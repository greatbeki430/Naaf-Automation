const express = require("express");
const {
  initializePayment,
  verifyPayment,
  getTransactions,
} = require("../controllers/paymentController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/initialize", initializePayment);
router.post("/verify", verifyPayment);
router.get("/transactions", getTransactions);

module.exports = router;
