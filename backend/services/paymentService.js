const axios = require("axios");
const { formatCurrency } = require("../../frontend/src/utils/helpers");
const { response } = require("../server");

class ChapaPaymentService {
  constructor(secretKey) {
    this.secretKey = secretKey;
    this.baseURL = "https://api.chapa.co/v1";
  }

  async initializeTransaction(email, amount, tx_ref, return_url, meta = {}) {
    try {
      const response = await axios.post(
        `${this.baseURL}/transaction/initialize`,
        {
          amount,
          currency: "ETB",
          email,
          tx_ref,
          return_url,
          customization: {
            title: "Kecho Automation Studio",
            description: "Plan Subscription",
          },
          meta,
        },
        {
          headers: {
            Authorization: `Bearer ${this.secretKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000, // 10 seconds timeout
        }
      );
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error("Chapa init error:", error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data || error.message,
      };
    }
  }

  async verifyTransaction(reference) {
    try {
      const response = await axios.get(
        `${this.baseURL}/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${this.secretKey}`,
          },
          timeout: 10000,
        }
      );

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Chapa Verify Error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data || error.message
      };
    }
  }

  getPlanPrice(plan){
    const prices = {
      'starter': 50,
      'business': 200
    };
    return prices[plan] || 0;
  }

  //verify webhook signature
  verifyWebhookSignature(signature, payload, secret){
    const hmac = crypto.createHmac('sha256', secret);
    const digest = hmac.update(JSON.stringify(payload)).digest('hex');
    return signature === digest;
  }
}

module.exports = ChapaPaymentService;
