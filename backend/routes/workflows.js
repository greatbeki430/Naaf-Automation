const express = require("express");
const {
  createWorkflow,
  getWorkflows,
  getWorkflow,
  updateWorkflow,
  deleteWorkflow,
  toggleWorkflow,
} = require("../controllers/workflowController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").post(createWorkflow).get(getWorkflows);

router
  .route("/:id")
  .get(getWorkflow)
  .put(updateWorkflow)
  .delete(deleteWorkflow);

router.patch("/:id/toggle", toggleWorkflow);

module.exports = router;
