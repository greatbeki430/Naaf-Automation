import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  Add as AddIcon,
  PlayArrow as PlayIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Pause as PauseIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";

const Workflows = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [workflows, setWorkflows] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);

  // Mock data - replace with actual API call
  useEffect(() => {
    const mockWorkflows = [
      {
        _id: "1",
        name: "Order Processor",
        description: "Processes orders from Telegram and adds to Google Sheets",
        trigger: { app: "telegram", event: "new_message" },
        actions: [{ app: "google_sheets", action: "add_row" }],
        isActive: true,
        runCount: 45,
        lastRun: "2024-01-15T10:30:00.000Z",
      },
      {
        _id: "2",
        name: "Customer Notifier",
        description: "Sends welcome emails to new customers",
        trigger: { app: "google_sheets", event: "new_row" },
        actions: [{ app: "email", action: "send_message" }],
        isActive: false,
        runCount: 12,
        lastRun: "2024-01-10T14:20:00.000Z",
      },
      {
        _id: "3",
        name: "Social Media Poster",
        description:
          "Automatically posts content to multiple social media platforms",
        trigger: { app: "webhook", event: "new_content" },
        actions: [
          { app: "twitter", action: "post_tweet" },
          { app: "facebook", action: "post_update" },
        ],
        isActive: true,
        runCount: 28,
        lastRun: "2024-01-18T15:45:00.000Z",
      },
    ];
    setWorkflows(mockWorkflows);
  }, []);

  const handleToggleStatus = workflowId => {
    setWorkflows(
      workflows.map(wf =>
        wf._id === workflowId ? { ...wf, isActive: !wf.isActive } : wf
      )
    );
  };

  const handleDeleteClick = workflow => {
    setSelectedWorkflow(workflow);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setWorkflows(workflows.filter(wf => wf._id !== selectedWorkflow._id));
    setDeleteDialogOpen(false);
    setSelectedWorkflow(null);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedWorkflow(null);
  };

  const getStatusColor = isActive => (isActive ? "success" : "default");

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          {t("workflows.title")}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          href="/builder"
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            fontWeight: 600,
            minWidth: { xs: "100%", sm: "auto" }, // Full width on mobile
          }}
        >
          {t("workflows.create_new")}
        </Button>
      </Box>

      {workflows.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: "center" }}>
          <Typography variant="h6" gutterBottom color="text.secondary">
            {t("workflows.no_workflows")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {t("workflows.get_started")}
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            href="/builder"
            size="large"
          >
            {t("workflows.create_first")}
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {workflows.map(workflow => (
            <Grid item xs={12} md={6} lg={4} key={workflow._id}>
              {" "}
              {/* Added lg={4} for better grid on larger screens */}
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 3,
                  },
                }}
              >
                <CardContent
                  sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 2,
                      minHeight: "40px", // Ensure consistent header height
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        fontWeight: 600,
                        flex: 1,
                        mr: 1,
                      }}
                    >
                      {workflow.name}
                    </Typography>
                    <Chip
                      label={
                        workflow.isActive
                          ? t("common.active")
                          : t("common.paused")
                      }
                      color={getStatusColor(workflow.isActive)}
                      size="small"
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      flexGrow: 1, // Push content to fill space
                      minHeight: "40px", // Consistent description height
                    }}
                  >
                    {workflow.description}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                      gutterBottom
                    >
                      {t("workflows.trigger")}:
                    </Typography>
                    <Chip
                      label={`${workflow.trigger.app}: ${workflow.trigger.event}`}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                      gutterBottom
                    >
                      {t("workflows.actions")}:
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {workflow.actions.map((action, index) => (
                        <Chip
                          key={index}
                          label={`${action.app}: ${action.action}`}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: "auto", // Push to bottom
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {t("workflows.runs")}: {workflow.runCount}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {t("workflows.last_run")}:{" "}
                      {new Date(workflow.lastRun).toLocaleDateString()}
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions
                  sx={{
                    justifyContent: "center",
                    px: 2,
                    pb: 2,
                    gap: 1, // Add gap between buttons
                  }}
                >
                  <IconButton
                    size="small"
                    onClick={() => handleToggleStatus(workflow._id)}
                    color={workflow.isActive ? "default" : "success"}
                    title={
                      workflow.isActive ? "Pause workflow" : "Activate workflow"
                    }
                  >
                    {workflow.isActive ? <PauseIcon /> : <PlayIcon />}
                  </IconButton>
                  <IconButton
                    size="small"
                    color="primary"
                    title="Edit workflow"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDeleteClick(workflow)}
                    title="Delete workflow"
                  >
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>{t("workflows.delete_confirm")}</DialogTitle>
        <DialogContent>
          <Typography>
            {t("workflows.delete_message")} "{selectedWorkflow?.name}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>{t("common.cancel")}</Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
          >
            {t("common.delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Workflows;
