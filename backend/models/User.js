const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

//Define subscription plan and their limit
const planLimits = {
  free: { maxWorkflows: 1, maxRunsPerMonth: 50 },
  starter: { maxWorkflows: 5, maxRunsPerMonth: 500 },
  business: { maxWorkflows: Infinity, maxRunsPerMonth: Infinity },
};

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "Please provide a valid email",
    ],
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false,
  },
  language: {
    type: String,
    enum: ["en", "am", "or", "ti"],
    default: "en",
  },
  phone: {
    type: String,
    trim: true,
  },
  plan: {
    type: String,
    enum: Object.keys(planLimits),
    default: "free",
  },
  subscriptionEnd: {
    type: Date,
  },
  runCount: {
    type: Number,
    default: 0,
  },
  lastRunReset: {
    type: Date,
    default: Date.now,
  },
  telegramChatId: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  lastLogin: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

//Indexes for better performance
userSchema.index({ email: 1 });
userSchema.index({ plan: 1 });
userSchema.index({ isActive: 1 });

//Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const saltRounds = 12;
    this.password = await bcrypt.hash(this.password, saltRounds);
    next();
  } catch (error) {
    next(error);
  }
});

//Update updateAt timestamp before saving
userSchema.pre("save", function (next) {
  this.updateAt = Date.now();
  next();
});

//Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

//Method to check if user can run a workflow (MONETIZATION LOGIC)
userSchema.methods.canRunWorkflow = function () {
  const now = new Date();

  //Reset runCount at the start of each month
  if (
    now.getMonth() !== this.lastRunReset.getMonth() ||
    now.getFullYear() !== this.lastRunReset.getFullYear()
  ) {
    this.runCount = 0;
    this.lastRunReset = now;
    return this.save().then(() => true);
  }

  const userList = planLimits[this.plan].maxRunsPerMonth;
  return this.runCount < userLimit;
};

//Virtual for checking if the subscription is active
userSchema.virtual("isSubscribed").get(function () {
  return (
    this.plan !== "free" &&
    (!this.subscriptionEnd || this.subscriptionEnd > new Date())
  );
});

//Virtual for checking if user can create more workflows
userSchema.virtual("canCreateWorkflow").get(async function () {
  const Workflow = mongoose.model("Workflow");
  const workflowCount = await Workflow.countDocuments({
    userId: this._id,
    isActive: true,
  });
  return workflowCount < planLimits[this.plan].maxWorkflows;
});

//Transform output to remove sensitive data
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.__v;
  return user;
};

module.exports = mongoose.model("User", userSchema);
