const express = require("express");
const {
  chapaWebhook,
  telegramWebhook,
} = require("../controllers/webhookController");
const router = express.Router();

//These routes are called by external services, so no authentication middleware
//But we verify using signatures/secrets

//Chapa payment webhook
router.post("/chapa", express.raw({ type: "application/json" }), chapaWebhook);

//Telegram webhook
router.post("/telegram", express.json(), telegramWebhook);

//Health check for webhooks
router.get("health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Webhooks are active",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;