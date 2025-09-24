import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Box,
  Chip,
} from "@mui/material";
import {
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { formatDate } from "../../utils/helpers";

const WorkflowCard = ({ workflow, onToggleStatus, onEdit, onDelete }) => {
  const { t } = useTranslation();

  const getStatusColor = isActive => (isActive ? "success" : "default");

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
            {workflow.name}
          </Typography>
          <Chip
            label={workflow.isActive ? t("common.active") : t("common.paused")}
            color={getStatusColor(workflow.isActive)}
            size="small"
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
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
          {workflow.actions.map((action, index) => (
            <Chip
              key={index}
              label={`${action.app}: ${action.action}`}
              size="small"
              variant="outlined"
              sx={{ mr: 1, mb: 1 }}
            />
          ))}
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {t("workflows.runs")}: {workflow.runCount}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t("workflows.last_run")}: {formatDate(workflow.lastRun)}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "center", px: 2, pb: 2 }}>
        <IconButton
          size="small"
          onClick={() => onToggleStatus(workflow._id)}
          color={workflow.isActive ? "default" : "success"}
        >
          {workflow.isActive ? <PauseIcon /> : <PlayIcon />}
        </IconButton>
        <IconButton
          size="small"
          color="primary"
          onClick={() => onEdit(workflow)}
        >
          <EditIcon />
        </IconButton>
        <IconButton
          size="small"
          color="error"
          onClick={() => onDelete(workflow)}
        >
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default WorkflowCard;
