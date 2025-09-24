import React from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Card,
  CardContent,
  Button,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  PlayArrow,
  Add,
  TrendingUp,
  AccountTree,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";
import StatsCard from "../components/Dashboard/StatsCard";
import UsageMeter from "../components/Dashboard/UsageMeter";

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const theme = useTheme();

  const stats = {
    totalWorkflows: 3,
    activeWorkflows: 2,
    monthlyRuns: user?.runCount || 0,
    successRate: 98.5,
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 700, color: "text.primary" }}
        >
          {t("dashboard.welcome")}, {user?.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t("dashboard.subtitle")}
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title={t("dashboard.total_workflows")}
            value={stats.totalWorkflows}
            icon={<AccountTree sx={{ fontSize: 40 }} />}
            color={theme.palette.primary.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title={t("dashboard.active_workflows")}
            value={stats.activeWorkflows}
            icon={<PlayArrow sx={{ fontSize: 40 }} />}
            color={theme.palette.success.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title={t("dashboard.monthly_runs")}
            value={stats.monthlyRuns}
            icon={<TrendingUp sx={{ fontSize: 40 }} />}
            color={theme.palette.warning.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title={t("dashboard.success_rate")}
            value={`${stats.successRate}%`}
            icon={<DashboardIcon sx={{ fontSize: 40 }} />}
            color={theme.palette.info.main}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: "100%" }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              {t("dashboard.usage_title")}
            </Typography>
            <UsageMeter
              current={user?.runCount || 0}
              max={
                user?.plan === "free"
                  ? 50
                  : user?.plan === "starter"
                  ? 500
                  : Infinity
              }
              plan={user?.plan}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #07813b 0%, #34a56d 100%)",
              color: "white",
            }}
          >
            <CardContent
              sx={{
                p: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                {t("dashboard.quick_actions")}
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                {t("dashboard.quick_actions_desc")}
              </Typography>
              <Box
                sx={{ mt: "auto", display: "flex", gap: 2, flexWrap: "wrap" }}
              >
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  href="/builder"
                  sx={{
                    backgroundColor: "white",
                    color: "primary.main",
                    "&:hover": {
                      backgroundColor: "grey.100",
                    },
                  }}
                >
                  {t("workflow.create_new")}
                </Button>
                <Button
                  variant="outlined"
                  href="/workflows"
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  {t("workflow.view_all")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
