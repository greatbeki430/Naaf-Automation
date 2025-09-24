import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  alpha,
} from "@mui/material";
import {
  AutoAwesome as AutoAwesomeIcon,
  ConnectWithoutContact as ConnectIcon,
  TrendingUp as TrendingIcon,
  Security as SecurityIcon,
  Schedule as ScheduleIcon,
  RocketLaunch as RocketIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const Features = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const features = [
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.automation.title") || "No-Code Automation",
      description:
        t("home.features.automation.description") ||
        "Build complex workflows with a simple drag-and-drop interface, no coding skills required.",
      color: theme.palette.primary.main,
    },
    {
      icon: <ConnectIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.integration.title") || "App Integrations",
      description:
        t("home.features.integration.description") ||
        "Connect over 100 apps like Slack, Google Workspace, Salesforce, and more to automate your workflows.",
      color: theme.palette.secondary.main,
    },
    {
      icon: <TrendingIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.productivity.title") || "Boost Productivity",
      description:
        t("home.features.productivity.description") ||
        "Automate repetitive tasks to save time and focus on strategic priorities.",
      color: "#6A0DAD",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 50 }} />,
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security with 99.9% uptime guarantee to protect your data and ensure reliability.",
      color: "#FF6B35",
    },
    {
      icon: <ScheduleIcon sx={{ fontSize: 50 }} />,
      title: "24/7 Monitoring",
      description:
        "Continuous monitoring ensures your workflows run smoothly around the clock.",
      color: "#00C9A7",
    },
    {
      icon: <RocketIcon sx={{ fontSize: 50 }} />,
      title: "Lightning Fast",
      description:
        "Execute actions in milliseconds with our optimized automation engine.",
      color: "#FF8066",
    },
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: "background.default" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            textAlign: "center",
            fontWeight: 800,
            background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Our Features
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Discover the powerful features of Gammachuu Qabeenya that streamline
          your workflows and boost productivity.
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  p: 3,
                  textAlign: "center",
                  border: "none",
                  background:
                    "linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  borderRadius: 3,
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      color: feature.color,
                      mb: 2,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: "50%",
                        background: `linear-gradient(145deg, ${alpha(
                          feature.color,
                          0.15
                        )} 0%, ${alpha(feature.color, 0.05)} 100%)`,
                      }}
                    >
                      {feature.icon}
                    </Box>
                  </Box>
                  <Typography
                    variant="h5"
                    gutterBottom
                    sx={{ fontWeight: 600 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Features;
