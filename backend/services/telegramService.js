const axios = require("axios");

class TelegramService {
  constructor(botToken) {
    this.botToken = botToken;
    this.apiUrl = `https://api.telegram.org/bot${botToken}`;
  }

  async sendMessage(chatId, text, parseMode = "HTML", replyMarkup = null) {
    try {
      const payload = {
        chat_id: chatId,
        text,
        parse_mode: parseMode,
      };

      if (replyMarkup) {
        payload.reply_markup = replyMarkup;
      }

      const response = await axios.post(`${this.apiUrl}/sendMessage`, payload, {
        timeout: 5000,
      });

      return response.data;
    } catch (error) {
      console.error(
        "Error sending Telegram message:",
        error.response?.data || error.message
      );
      throw new Error("Failed to send Telegram message");
    }
  }

  async setWebhook(url, secretToken = null) {
    try {
      const payload = { url };
      if (secretToken) {
        payload.secret_token = secretToken;
      }

      const response = await axios.post(`${this.apiUrl}/setWebhook`, payload, {
        timeout: 10000,
      });

      return response.data;
    } catch (error) {
      console.error(
        "Error setting Telegram webhook:",
        error.response?.data || error.message
      );
      throw new Error("Failed to set Telegram webhook");
    }
  }

  async deleteWebhook() {
    try {
      const response = await axios.post(
        `${this.apiUrl}/deleteWebhook`,
        {},
        {
          timeout: 10000,
        }
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error deleting Telegram webhook:",
        error.response?.data || error.message
      );
      throw new Error("Failed to delete Telegram webhook");
    }
  }

  async getWebhookInfo() {
    try {
      const response = await axios.get(`${this.apiUrl}/getWebhookInfo`, {
        timeout: 10000,
      });
      return response.data;
    } catch (error) {
      console.error(
        "Error getting Telegram webhook info:",
        error.response?.data || error.message
      );
      throw new Error("Failed to get Telegram webhook info");
    }
  }

  processUpdate(update) {
    if (update.message) {
      return {
        type: "message",
        chatId: update.message.chat.id,
        text: update.message.text,
        userId: update.message.from.id,
        firstName: update.message.from.first_name,
        lastName: update.message.from.last_name || "",
        username: update.message.from.username || "",
        messageId: update.message.message_id,
        date: update.message.date,
      };
    }

    if (update.callback_query) {
      return {
        type: "callback_query",
        data: update.callback_query.data,
        from: update.callback_query.from,
        message: update.callback_query.message,
      };
    }

    return null;
  }

  // Format message with variables
  formatMessage(template, data) {
    return template.replace(/{(\w+)}/g, (match, key) => {
      return data[key] !== undefined ? data[key] : match;
    });
  }

  // Create inline keyboard
  createInlineKeyboard(buttons) {
    return {
      inline_keyboard: buttons,
    };
  }
}

module.exports = TelegramService;
