import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  alpha,
  Fade,
  Zoom,
  InputAdornment,
  Tooltip,
} from "@mui/material";
import {
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  Delete as DeleteIcon,
  Settings as SettingsIcon,
  CheckCircle,
  PlayArrow,
  Warning,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";

const Builder = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedTrigger, setSelectedTrigger] = useState(null);
  const [selectedActions, setSelectedActions] = useState([]);
  const [workflowName, setWorkflowName] = useState("");
  const [workflowDescription, setWorkflowDescription] = useState("");
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [currentConfig, setCurrentConfig] = useState(null);
  const [configValues, setConfigValues] = useState({});

  // Enhanced steps with translations
  const steps = [
    t("builder.steps.select_trigger"),
    t("builder.steps.add_actions"),
    t("builder.steps.configure"), // This was missing in your original
    t("builder.steps.review"),
  ];

  // Enhanced triggers with better icons and descriptions
  const triggers = [
    {
      id: "telegram_message",
      name: "Telegram Message",
      icon: "💬",
      description: "When a new message is received in Telegram",
      color: "#0088cc",
      config: [
        {
          key: "bot_token",
          label: "Bot Token",
          type: "text",
          required: true,
          helperText: "Your Telegram bot token from BotFather",
          placeholder: "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11",
        },
        {
          key: "keyword",
          label: "Keyword Filter",
          type: "text",
          required: false,
          helperText: "Optional keyword to filter messages",
          placeholder: "order, alert, notification",
        },
      ],
    },
    {
      id: "google_sheets",
      name: "Google Sheets",
      icon: "📊",
      description: "When a new row is added to Google Sheets",
      color: "#34a853",
      config: [
        {
          key: "spreadsheet_id",
          label: "Spreadsheet ID",
          type: "text",
          required: true,
          helperText: "The ID from your Google Sheets URL",
          placeholder: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        },
        {
          key: "sheet_name",
          label: "Sheet Name",
          type: "text",
          required: true,
          helperText: "Name of the specific sheet",
          placeholder: "Sheet1",
        },
      ],
    },
    {
      id: "webhook",
      name: "Webhook",
      icon: "🌐",
      description: "When a webhook is received",
      color: "#ff6b35",
      config: [
        {
          key: "webhook_url",
          label: "Webhook URL",
          type: "text",
          required: true,
          helperText: "Unique URL for receiving webhooks",
          placeholder: "https://api.yourapp.com/webhook/unique-id",
        },
        {
          key: "secret",
          label: "Secret Key",
          type: "text",
          required: false,
          helperText: "Optional secret for verification",
          placeholder: "your-secret-key",
        },
      ],
    },
  ];

  // Enhanced actions
  const actions = [
    {
      id: "telegram_send",
      name: "Send Telegram Message",
      icon: "📤",
      description: "Send a message to Telegram",
      color: "#0088cc",
      config: [
        {
          key: "chat_id",
          label: "Chat ID",
          type: "text",
          required: true,
          helperText: "Telegram chat ID or username",
          placeholder: "@username or 123456789",
        },
        {
          key: "message",
          label: "Message Template",
          type: "textarea",
          required: true,
          helperText: "Message content with {{variables}}",
          placeholder: "Hello! New order: {{order_id}}",
        },
      ],
    },
    {
      id: "google_sheets_add",
      name: "Add to Google Sheets",
      icon: "📝",
      description: "Add data to Google Sheets",
      color: "#34a853",
      config: [
        {
          key: "spreadsheet_id",
          label: "Spreadsheet ID",
          type: "text",
          required: true,
          helperText: "The ID from your Google Sheets URL",
          placeholder: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        },
        {
          key: "range",
          label: "Cell Range",
          type: "text",
          required: true,
          helperText: "Range where data will be added (e.g., A1:B2)",
          placeholder: "Sheet1!A:B",
        },
      ],
    },
    {
      id: "email_send",
      name: "Send Email",
      icon: "✉️",
      description: "Send an email notification",
      color: "#ea4335",
      config: [
        {
          key: "to",
          label: "Recipient Email",
          type: "email",
          required: true,
          placeholder: "recipient@example.com",
        },
        {
          key: "subject",
          label: "Subject",
          type: "text",
          required: true,
          placeholder: "New Notification",
        },
        {
          key: "body",
          label: "Email Body",
          type: "textarea",
          required: true,
          placeholder: "Hello, this is an automated message...",
        },
      ],
    },
  ];

  // Enhanced handler functions
  const handleNext = () => {
    setActiveStep(prevStep => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep(prevStep => prevStep - 1);
  };

  const handleTriggerSelect = trigger => {
    setSelectedTrigger(trigger);
    handleNext();
  };

  const handleActionSelect = action => {
    setSelectedActions([...selectedActions, { ...action, config: {} }]);
  };

  const handleActionRemove = actionId => {
    setSelectedActions(
      selectedActions.filter(action => action.id !== actionId)
    );
  };

  const openConfigDialog = (action, index) => {
    setCurrentConfig({ action, index });
    setConfigValues(selectedActions[index]?.config || {});
    setConfigDialogOpen(true);
  };

  const handleConfigSave = () => {
    const updatedActions = [...selectedActions];
    updatedActions[currentConfig.index].config = configValues;
    setSelectedActions(updatedActions);
    setConfigDialogOpen(false);
    setCurrentConfig(null);
    setConfigValues({});
  };

  const handleConfigChange = (key, value) => {
    setConfigValues(prev => ({ ...prev, [key]: value }));
  };

  const handleCreateWorkflow = async () => {
    try {
      const workflowData = {
        name: workflowName,
        description: workflowDescription,
        trigger: {
          app: selectedTrigger.id,
          event: "trigger_event",
          config: {},
        },
        actions: selectedActions.map(action => ({
          app: action.id,
          action: "perform_action",
          config: action.config,
          order: selectedActions.indexOf(action) + 1,
        })),
      };

      console.log("Creating workflow:", workflowData);
      alert(t("builder.workflow_created")); // Added translation

      // Reset form
      setActiveStep(0);
      setSelectedTrigger(null);
      setSelectedActions([]);
      setWorkflowName("");
      setWorkflowDescription("");
    } catch (error) {
      console.error("Error creating workflow:", error);
      alert(t("builder.creation_failed"));
    }
  };

  // Enhanced Step 0: Trigger Selection
  const renderTriggerStep = () => (
    <Fade in={true} timeout={500}>
      <Box>
        <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          {t("builder.choose_trigger")}
        </Typography>
        <Grid container spacing={3}>
          {triggers.map((trigger, index) => (
            <Grid item xs={12} md={6} key={trigger.id}>
              <Zoom in={true} timeout={300 + index * 100}>
                <Card
                  sx={{
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    border:
                      selectedTrigger?.id === trigger.id
                        ? `3px solid ${trigger.color}`
                        : "2px solid",
                    borderColor:
                      selectedTrigger?.id === trigger.id
                        ? trigger.color
                        : alpha(theme.palette.divider, 0.5),
                    background:
                      selectedTrigger?.id === trigger.id
                        ? `linear-gradient(135deg, ${alpha(
                            trigger.color,
                            0.1
                          )} 0%, ${alpha(trigger.color, 0.05)} 100%)`
                        : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: `0 15px 30px ${alpha(trigger.color, 0.2)}`,
                      borderColor: trigger.color,
                    },
                    height: "100%",
                  }}
                  onClick={() => handleTriggerSelect(trigger)}
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Typography
                      variant="h1"
                      sx={{
                        mb: 2,
                        fontSize: "4rem",
                        filter:
                          selectedTrigger?.id === trigger.id
                            ? "drop-shadow(0 4px 8px rgba(0,0,0,0.2))"
                            : "none",
                      }}
                    >
                      {trigger.icon}
                    </Typography>
                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{
                        fontWeight: 700,
                        color:
                          selectedTrigger?.id === trigger.id
                            ? trigger.color
                            : "text.primary",
                      }}
                    >
                      {trigger.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ lineHeight: 1.6 }}
                    >
                      {trigger.description}
                    </Typography>
                    {selectedTrigger?.id === trigger.id && (
                      <Box sx={{ mt: 2 }}>
                        <Chip
                          icon={<CheckCircle />}
                          label="Selected"
                          color="success"
                          size="small"
                        />
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Fade>
  );

  // Enhanced Step 1: Action Selection
  const renderActionStep = () => (
    <Fade in={true} timeout={500}>
      <Box>
        <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          {t("builder.add_actions_description")}
        </Typography>

        <Box
          sx={{
            mb: 4,
            p: 3,
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            borderRadius: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <PlayArrow /> {t("builder.selected_trigger")}:
          </Typography>
          <Chip
            label={selectedTrigger?.name}
            color="primary"
            sx={{ mt: 1, fontWeight: 600 }}
          />
        </Box>

        <Grid container spacing={3}>
          {actions.map((action, index) => (
            <Grid item xs={12} md={6} key={action.id}>
              <Zoom in={true} timeout={300 + index * 100}>
                <Card
                  sx={{
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    border: selectedActions.some(a => a.id === action.id)
                      ? `3px solid ${action.color}`
                      : "2px solid",
                    borderColor: selectedActions.some(a => a.id === action.id)
                      ? action.color
                      : alpha(theme.palette.divider, 0.5),
                    background: selectedActions.some(a => a.id === action.id)
                      ? `linear-gradient(135deg, ${alpha(
                          action.color,
                          0.1
                        )} 0%, ${alpha(action.color, 0.05)} 100%)`
                      : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: `0 15px 30px ${alpha(action.color, 0.2)}`,
                      borderColor: action.color,
                    },
                    height: "100%",
                  }}
                  onClick={() => handleActionSelect(action)}
                >
                  <CardContent sx={{ p: 3, textAlign: "center" }}>
                    <Typography variant="h2" sx={{ mb: 1, fontSize: "3rem" }}>
                      {action.icon}
                    </Typography>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontWeight: 600 }}
                    >
                      {action.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {action.description}
                    </Typography>
                    {selectedActions.some(a => a.id === action.id) && (
                      <Box sx={{ mt: 1 }}>
                        <Chip
                          icon={<CheckCircle />}
                          label="Added"
                          color="success"
                          size="small"
                        />
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {selectedActions.length > 0 && (
          <Fade in={true} timeout={500}>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                {t("builder.selected_actions")} ({selectedActions.length})
              </Typography>
              <Grid container spacing={2}>
                {selectedActions.map((action, index) => (
                  <Grid item xs={12} key={action.id}>
                    <Paper
                      sx={{
                        p: 3,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background: `linear-gradient(135deg, ${alpha(
                          action.color,
                          0.05
                        )} 0%, #ffffff 100%)`,
                        border: `2px solid ${alpha(action.color, 0.2)}`,
                        borderRadius: 2,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          borderColor: action.color,
                          transform: "translateX(4px)",
                        },
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Typography variant="h3" sx={{ fontSize: "2.5rem" }}>
                          {action.icon}
                        </Typography>
                        <Box>
                          <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 600 }}
                          >
                            {action.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {action.description}
                          </Typography>
                        </Box>
                      </Box>
                      <Box>
                        <Tooltip title={t("builder.configure_action")}>
                          <IconButton
                            color="primary"
                            onClick={() => openConfigDialog(action, index)}
                            sx={{
                              bgcolor: alpha(action.color, 0.1),
                              "&:hover": { bgcolor: alpha(action.color, 0.2) },
                            }}
                          >
                            <SettingsIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t("builder.remove")}>
                          <IconButton
                            color="error"
                            onClick={() => handleActionRemove(action.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.error.main, 0.1),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.error.main, 0.2),
                              },
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Fade>
        )}
      </Box>
    </Fade>
  );

  // Enhanced Step 2: Configuration
  const renderConfigStep = () => (
    <Fade in={true} timeout={500}>
      <Box>
        <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          {t("builder.configure_workflow")}
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label={t("builder.workflow_name")}
              value={workflowName}
              onChange={e => setWorkflowName(e.target.value)}
              required
              helperText={t("builder.name_helper")}
              placeholder={t("builder.name_placeholder")}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography color="text.secondary">📝</Typography>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label={t("builder.workflow_description")}
              value={workflowDescription}
              onChange={e => setWorkflowDescription(e.target.value)}
              multiline
              rows={4}
              helperText={t("builder.description_helper")}
              placeholder={t("builder.description_placeholder")}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );

  // Enhanced Step 3: Review
  const renderReviewStep = () => (
    <Fade in={true} timeout={500}>
      <Box>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          {t("builder.review_workflow")}
        </Typography>

        <Paper
          sx={{
            p: 4,
            mb: 3,
            background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
          }}
        >
          <Typography
            variant="subtitle1"
            gutterBottom
            color="primary"
            sx={{ fontWeight: 700 }}
          >
            📋 {t("builder.workflow_details")}:
          </Typography>
          <Box sx={{ pl: 2, mb: 3 }}>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>🏷️ {t("builder.workflow_name")}:</strong>{" "}
              {workflowName || (
                <Typography component="span" color="error">
                  Not set
                </Typography>
              )}
            </Typography>
            <Typography variant="body1">
              <strong>📄 {t("builder.workflow_description")}:</strong>{" "}
              {workflowDescription || (
                <Typography component="span" color="text.secondary">
                  No description
                </Typography>
              )}
            </Typography>
          </Box>

          <Typography
            variant="subtitle1"
            gutterBottom
            color="primary"
            sx={{ fontWeight: 700, mt: 3 }}
          >
            ⚡ {t("builder.review_trigger")}:
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
              p: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              borderRadius: 2,
            }}
          >
            <Typography variant="h4">{selectedTrigger?.icon}</Typography>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {selectedTrigger?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedTrigger?.description}
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="subtitle1"
            gutterBottom
            color="primary"
            sx={{ fontWeight: 700 }}
          >
            🎯 {t("builder.review_actions")} ({selectedActions.length}):
          </Typography>
          {selectedActions.map((action, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 2,
                p: 2,
                bgcolor: alpha(action.color, 0.05),
                borderRadius: 2,
                border: `1px solid ${alpha(action.color, 0.2)}`,
              }}
            >
              <Typography variant="h4">{action.icon}</Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {action.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {action.description}
                </Typography>
                {Object.keys(action.config).length > 0 ? (
                  <Chip
                    icon={<CheckCircle />}
                    label={t("builder.configured")}
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                ) : (
                  <Chip
                    icon={<Warning />}
                    label="Not Configured"
                    color="warning"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                )}
              </Box>
            </Box>
          ))}
        </Paper>
      </Box>
    </Fade>
  );

  const getStepContent = step => {
    switch (step) {
      case 0:
        return renderTriggerStep();
      case 1:
        return renderActionStep();
      case 2:
        return renderConfigStep();
      case 3:
        return renderReviewStep();
      default:
        return "Unknown step";
    }
  };

  return (
    <Box sx={{ flexGrow: 1, mt: 2 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 700,
              background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t("builder.title")}
          </Typography>

          {/* Enhanced Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel
                  sx={{
                    "& .MuiStepLabel-label": {
                      fontWeight: activeStep === index ? 600 : 400,
                      color:
                        activeStep === index
                          ? "primary.main"
                          : "text.secondary",
                    },
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Paper
          sx={{
            p: 4,
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          }}
        >
          {getStepContent(activeStep)}

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 4,
              pt: 3,
              borderTop: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              startIcon={<ArrowBackIcon />}
              sx={{
                borderRadius: 2,
                px: 3,
                fontWeight: 600,
              }}
            >
              {t("common.back")}
            </Button>

            <Button
              variant="contained"
              onClick={
                activeStep === steps.length - 1
                  ? handleCreateWorkflow
                  : handleNext
              }
              disabled={
                (activeStep === 0 && !selectedTrigger) ||
                (activeStep === 1 && selectedActions.length === 0) ||
                (activeStep === 2 && !workflowName.trim())
              }
              endIcon={activeStep === steps.length - 1 ? null : <AddIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1,
                fontWeight: 600,
                background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #045a29 0%, #07813b 100%)",
                },
              }}
            >
              {activeStep === steps.length - 1
                ? t("builder.create_workflow")
                : t("common.next")}
            </Button>
          </Box>
        </Paper>

        {/* Enhanced Configuration Dialog */}
        <Dialog
          open={configDialogOpen}
          onClose={() => setConfigDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 700,
              background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ⚙️ {t("builder.configure_action")}: {currentConfig?.action.name}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            {currentConfig?.action.config.map(field => (
              <Box key={field.key} sx={{ mb: 3 }}>
                {field.type === "textarea" ? (
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label={field.label}
                    value={configValues[field.key] || ""}
                    onChange={e =>
                      handleConfigChange(field.key, e.target.value)
                    }
                    required={field.required}
                    helperText={field.helperText}
                    placeholder={field.placeholder}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        "&:hover fieldset": {
                          borderColor: "primary.main",
                        },
                      },
                    }}
                  />
                ) : (
                  <TextField
                    fullWidth
                    type={field.type}
                    label={field.label}
                    value={configValues[field.key] || ""}
                    onChange={e =>
                      handleConfigChange(field.key, e.target.value)
                    }
                    required={field.required}
                    helperText={field.helperText}
                    placeholder={field.placeholder}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        "&:hover fieldset": {
                          borderColor: "primary.main",
                        },
                      },
                    }}
                    InputProps={{
                      startAdornment:
                        field.type === "email" ? (
                          <InputAdornment position="start">📧</InputAdornment>
                        ) : null,
                    }}
                  />
                )}
              </Box>
            ))}
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button
              onClick={() => setConfigDialogOpen(false)}
              sx={{ borderRadius: 2, px: 3 }}
            >
              {t("common.cancel")}
            </Button>
            <Button
              onClick={handleConfigSave}
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 3,
                background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
              }}
            >
              {t("builder.save_configuration")}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Builder;
