const Workflow = require("../models/Workflow");
const User = require("../models/User");

exports.createWorkflow = async (req, res, next) => {
  try {
    const { name, description, trigger, actions } = req.body;

    // Check user's plan limits
    const user = await User.findById(req.user.id);
    const currentWorkflowCount = await Workflow.countDocuments({
      userId: req.user.id,
    });

    const planLimits = {
      free: { maxWorkflows: 1 },
      starter: { maxWorkflows: 5 },
      business: { maxWorkflows: Infinity },
    };

    const userLimit = planLimits[user.plan].maxWorkflows;

    if (currentWorkflowCount >= userLimit) {
      return res.status(400).json({
        success: false,
        message: `You have reached your plan limit of ${userLimit} workflows. Upgrade to create more.`,
      });
    }

    const workflow = await Workflow.create({
      name,
      description,
      trigger,
      actions,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Workflow created successfully",
      data: workflow,
    });
  } catch (error) {
    next(error);
  }
};

exports.getWorkflows = async (req, res, next) => {
  try {
    const workflows = await Workflow.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: workflows.length,
      data: workflows,
    });
  } catch (error) {
    next(error);
  }
};

exports.getWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    res.status(200).json({
      success: true,
      data: workflow,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateWorkflow = async (req, res, next) => {
  try {
    const { name, description, trigger, actions, isActive } = req.body;

    let workflow = await Workflow.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    workflow = await Workflow.findByIdAndUpdate(
      req.params.id,
      { name, description, trigger, actions, isActive },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Workflow updated successfully",
      data: workflow,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    await Workflow.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Workflow deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

exports.toggleWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!workflow) {
      return res.status(404).json({
        success: false,
        message: "Workflow not found",
      });
    }

    workflow.isActive = !workflow.isActive;
    await workflow.save();

    res.status(200).json({
      success: true,
      message: `Workflow ${
        workflow.isActive ? "activated" : "deactivated"
      } successfully`,
      data: workflow,
    });
  } catch (error) {
    next(error);
  }
};
