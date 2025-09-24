const User = require("../models/User");
const Transaction = require("../models/Transaction");
const ChapaPaymentService = require("../services/paymentService");
const chapa = new ChapaPaymentService(process.env.CHAPA_SECRET_KEY);

exports.initializePayment = async (req, res, next) => {
  try {
    const { plan } = req.body;
    const user = await User.findById(req.user.id);

    // Validate plan
    const validPlans = ["starter", "business"];
    if (!validPlans.includes(plan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan selected",
      });
    }

    const amount = chapa.getPlanPrice(plan);
    if (amount === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan selected",
      });
    }

    // Create a unique transaction reference
    const tx_ref = `kecho-${user._id}-${Date.now()}`;
    const return_url = `${process.env.FRONTEND_URL}/dashboard?payment=verify`;

    const result = await chapa.initializeTransaction(
      user.email,
      amount,
      tx_ref,
      return_url,
      {
        user_id: user._id.toString(),
        plan: plan,
        user_email: user.email,
      }
    );

    if (!result.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to initialize payment",
        error: result.error,
      });
    }

    // Save transaction to database
    await Transaction.create({
      userId: user._id,
      tx_ref,
      amount,
      currency: "ETB",
      plan,
      status: "pending",
      chapaReference: result.data.data.reference,
    });

    res.status(200).json({
      success: true,
      message: "Payment initialized",
      data: { checkout_url: result.data.data.checkout_url },
    });
  } catch (error) {
    next(error);
  }
};

exports.verifyPayment = async (req, res, next) => {
  try {
    const { tx_ref } = req.body;

    const transaction = await Transaction.findOne({ tx_ref });
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    const result = await chapa.verifyTransaction(transaction.chapaReference);

    if (result.success && result.data.status === "success") {
      // Update transaction status
      transaction.status = "completed";
      transaction.verifiedAt = new Date();
      await transaction.save();

      // Update user plan
      const user = await User.findById(transaction.userId);
      user.plan = transaction.plan;
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 30); // 30 days subscription
      user.subscriptionEnd = endDate;
      user.runCount = 0; // Reset run count
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
        data: {
          transaction: transaction,
          user: {
            plan: user.plan,
            subscriptionEnd: user.subscriptionEnd,
          },
        },
      });
    } else {
      transaction.status = "failed";
      await transaction.save();

      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }
  } catch (error) {
    next(error);
  }
};

exports.getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select("-__v");

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
};
