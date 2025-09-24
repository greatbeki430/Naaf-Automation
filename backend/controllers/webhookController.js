const crypto = require('crypto');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

exports.chapaWebhook = async (req, res) => {
  try {
    // Verify webhook signature
    const signature = req.headers['chapa-signature'];
    const hmac = crypto.createHmac('sha256', process.env.CHAPA_WEBHOOK_SECRET);
    const digest = hmac.update(JSON.stringify(req.body)).digest('hex');
    
    if (signature !== digest) {
      console.error('Invalid webhook signature');
      return res.status(401).send('Invalid signature');
    }

    const event = req.body;
    console.log('Received Chapa Webhook:', event);

    // Handle successful charge completion
    if (event.status === 'success' && event.event === 'charge.complete') {
      const { user_id, plan, user_email } = event.meta;

      // Find existing transaction
      const transaction = await Transaction.findOne({ 
        chapaReference: event.data.reference 
      });

      if (transaction) {
        transaction.status = 'completed';
        transaction.verifiedAt = new Date();
        await transaction.save();
      }

      // Update user plan
      const user = await User.findById(user_id);
      if (user) {
        user.plan = plan;
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 30);
        user.subscriptionEnd = endDate;
        user.runCount = 0;
        await user.save();

        console.log(`User ${user.email} upgraded to ${plan} plan via webhook`);
      }
    }
    res.status(200).send('Webhook recieved');
  }catch(error){
    console.error('Webhook error:', error);
    res.status(500).send('Webhook processing failed');
  }
};

exports.telegramWebhook = async (req,res) => {
  try{
    require('../services/workflowEngine').processTelegramUpdate(req.body);
    res.status(200).send('OK');
  }catch(error) {
    console.error('Telegram webhook error:', error);
    res.status(200).send('OK');
  }
};