// components/Dashboard/UsageMeter.js
import React from "react";
import { Box, LinearProgress, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const UsageMeter = ({ current, max, plan }) => {
  const { t } = useTranslation();
  const percentage = Math.min((current / max) * 100, 100);

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          {t("dashboard.usage")}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {current} / {max === Infinity ? "∞" : max} {t("dashboard.runs")}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percentage}
        sx={{
          height: 8,
          borderRadius: 4,
          backgroundColor: "grey.200",
          "& .MuiLinearProgress-bar": {
            borderRadius: 4,
            backgroundColor: percentage > 90 ? "error.main" : "primary.main",
          },
        }}
      />
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        {t("dashboard.plan")}: {plan}
      </Typography>
    </Box>
  );
};

export default UsageMeter;
