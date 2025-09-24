const User = require('../models/User');
const Workflow = require('../models/Workflow');
const TelegramService = require('./telegramService');

class WorkflowEngine {
  constructor() {
    this.telegramService = new TelegramService(process.env.TELEGRAM_BOT_TOKEN);
    this.isProcessing = false;
  }

  // Main function to process a Telegram update against all relevant workflows
  async processTelegramUpdate(update) {
    if (this.isProcessing) {
      console.log('Workflow engine is already processing an update');
      return;
    }

    this.isProcessing = true;
    
    try {
      const processedUpdate = this.telegramService.processUpdate(update);
      if (!processedUpdate) {
        console.log('No processable update found');
        return;
      }

      // Find all active workflows with a Telegram trigger
      const relevantWorkflows = await Workflow.find({
        isActive: true,
        'trigger.app': 'telegram',
        'trigger.event': 'new_message',
      }).populate('userId');

      console.log(`Found ${relevantWorkflows.length} relevant workflows`);

      for (const workflow of relevantWorkflows) {
        try {
          // Check if user can run this workflow (monetization)
          const canRun = await workflow.userId.canRunWorkflow();
          if (!canRun) {
            console.log(`User ${workflow.userId.email} has exceeded their monthly limit. Skipping workflow.`);
            continue;
          }

          // Check trigger conditions
          if (!this.matchesTrigger(workflow.trigger, processedUpdate)) {
            continue;
          }

          console.log(`Executing workflow "${workflow.name}" for user ${workflow.userId.email}`);

          // Execute all actions in the workflow
          await this.executeWorkflow(workflow, processedUpdate);

          // Update user's run count
          workflow.userId.runCount += 1;
          await workflow.userId.save();

        } catch (error) {
          console.error(`Error executing workflow ${workflow._id}:`, error);
          await workflow.logExecution(false, error.message);
        }
      }

    } catch (error) {
      console.error('Error in workflow engine:', error);
    } finally {
      this.isProcessing = false;
    }
  }

  // Check if the update matches the trigger conditions
  matchesTrigger(trigger, update) {
    if (trigger.app !== 'telegram' || trigger.event !== 'new_message') {
      return false;
    }

    const triggerKeyword = trigger.config.get('keyword');
    if (triggerKeyword && !update.text.includes(triggerKeyword)) {
      return false;
    }

    const triggerChatId = trigger.config.get('chat_id');
    if (triggerChatId && triggerChatId !== update.chatId.toString()) {
      return false;
    }

    return true;
  }

  // Execute a workflow with its actions
  async executeWorkflow(workflow, data) {
    for (const action of workflow.actions) {
      try {
        await this.executeAction(action, data, workflow.userId);
      } catch (error) {
        console.error(`Failed to execute action ${action.order} in workflow ${workflow._id}:`, error);
        throw error; // Stop this workflow if an action fails
      }
    }

    // Update workflow stats on successful execution
    await workflow.logExecution(true);
  }

  // Execute a single action
  async executeAction(action, data, user) {
    switch (action.app) {
      case 'telegram':
        await this.executeTelegramAction(action, data, user);
        break;

      case 'email':
        await this.executeEmailAction(action, data, user);
        break;

      case 'google_sheets':
        await this.executeGoogleSheetsAction(action, data, user);
        break;

      case 'sms':
        await this.executeSmsAction(action, data, user);
        break;

      default:
        console.warn(`Unhandled action app: ${action.app}`);
    }
  }

  async executeTelegramAction(action, data, user) {
    if (action.action === 'send_message') {
      const chatId = action.config.get('chat_id') || user.telegramChatId || data.chatId;
      const messageTemplate = action.config.get('message');
      
      if (!chatId) {
        throw new Error('No chat ID specified for Telegram action');
      }

      const formattedMessage = this.telegramService.formatMessage(messageTemplate, data);
      await this.telegramService.sendMessage(chatId, formattedMessage);
    }
  }

  async executeEmailAction(action, data, user) {
    console.log('Would send email:', {
      to: action.config.get('to') || user.email,
      subject: action.config.get('subject'),
      body: this.formatMessage(action.config.get('body'), data)
    });
    // Implement email sending logic here
  }

  async executeGoogleSheetsAction(action, data, user) {
    console.log('Would update Google Sheets:', {
      spreadsheetId: action.config.get('spreadsheet_id'),
      range: action.config.get('range'),
      values: [data.firstName, data.text, new Date().toISOString()]
    });
    // Implement Google Sheets integration here
  }

  async executeSmsAction(action, data, user) {
    console.log('Would send SMS:', {
      to: action.config.get('to') || user.phone,
      message: this.formatMessage(action.config.get('message'), data)
    });
    // Implement SMS sending logic here
  }

  // Helper function to format messages with variables
  formatMessage(template, data) {
    return template.replace(/{(\w+)}/g, (match, key) => {
      return data[key] !== undefined ? data[key] : match;
    });
  }

  // Initialize the workflow engine
  async initialize() {
    try {
      // Set up Telegram webhook
      const webhookUrl = `${process.env.BACKEND_URL}/api/webhooks/telegram`;
      await this.telegramService.setWebhook(webhookUrl);
      console.log('Telegram webhook set up successfully');
    } catch (error) {
      console.error('Failed to initialize workflow engine:', error);
    }
  }
}

// Create singleton instance
const workflowEngine = new WorkflowEngine();

// Initialize on startup
workflowEngine.initialize().catch(console.error);

module.exports = workflowEngine;