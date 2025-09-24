import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
  Card,
  CardContent,
  useTheme,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import {
  Check as CheckIcon,
  Start as StarIcon,
  Upgrade as UpgradeIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";

const Pricing = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { user } = useAuth();
  const plans = [
    {
      name: "free",
      price: "0",
      currency: "ETB",
      period: t("pricing.month"),
      features: [
        t("pricing.features.50_runs"),
        t("pricing.features.1_workflow"),
        t("pricing.features.basic_integrations"),
        t("pricing.features.community_support"),
      ],
      buttonText: t("pricing.current_plan"),
      buttonVariant: "outlined",
      popular: false,
    },
    {
      name: "starter",
      price: "50",
      currency: "ETB",
      period: t("pricing.month"),
      features: [
        t("pricing.features.500_runs"),
        t("pricing.features.5_workflows"),
        t("pricing.features.all_integrations"),
        t("pricing.features.priority_support"),
        t("pricing.features.telegram_bot"),
      ],
      buttonText: t("pricing.upgrade"),
      buttonVariant: "contained",
      popular: true,
    },
    {
      name: "business",
      price: "200",
      currency: "ETB",
      period: t("pricing.month"),
      features: [
        t("pricing.features.unlimited_runs"),
        t("pricing.features.unlimited_workflows"),
        t("pricing.features.all_integrations"),
        t("pricing.features.24_7_support"),
        t("pricing.features.advanced_analytics"),
        t("pricing.features.custom_integrations"),
      ],
      buttonText: t("pricing.upgrade"),
      buttonVariant: "contained",
      popular: false,
    },
  ];

  const handleUpgrade = async plan => {
    if (user?.plan === plan) return;
    try {
      const response = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, userId: user.id }),
      });
      const data = await response.json();
      window.location.href = data.checkout_url;
    } catch (error) {
      console.error("Upgrade error:", error);
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h3"
            component="h1"
            gutterButtom
            sx={{ fontWeight: 700 }}
          >
            {t("pricing.title")}
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {t("pricing.subtitle")}
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {plans.map(plan => (
            <Grid item xs={12} md={4} key={plan.name}>
              <Card
                sx={{
                  height: "100%",
                  position: "relative",
                  border: plan.popular
                    ? ` 2px solid ${theme.palette.primary.main}`
                    : "1px solid",
                  borderColor: plan.popular ? "scale(1.02)" : "scale(1)",
                  transform: plan.popular ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: plan.popular ? "scale(1.05)" : "scale(1.03)",
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                {plan.popular && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 5,
                      left: "50%",
                      transform: "translate(-50%)",
                      // backgroundColor: "primary.main",
                      color: "primary.main",
                      // px: 2,
                      // py: 0.5,
                      // borderRadius: 2,
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      alignItems: 'center',
                      justifyContent:'center'
                    }}
                  >
                    <StarIcon sx={{ fontSize: 14, mr: 0.5 }} />
                    {t("pricing.most_popular")}
                  </Box>
                )}
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    gutterBottom
                    sx={{ fontWeight: 600, textTransform: "capitalize" }}
                  >
                    {plan.name}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "baseline", mb: 3 }}>
                    <Typography
                      variant="h3"
                      component="div"
                      sx={{ fontWeight: 700 }}
                    >
                      {plan.price}
                    </Typography>
                    <Typography
                      variant="h6"
                      color="text.secondary"
                      sx={{ ml: 1 }}
                    >
                      {plan.currency}/{plan.period}
                    </Typography>
                  </Box>
                  <List dense sx={{ mb: 3 }}>
                    {plan.features.map((feature, index) => (
                      <ListItem key={index} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <CheckIcon sx={{ color: "success.main" }} />
                        </ListItemIcon>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>
                  <Button
                    fullWidth
                    variant={
                      user?.plan === plan.name ? "outlined" : plan.buttonVariant
                    }
                    size="large"
                    startIcon={user?.plan !== plan.name && <UpgradeIcon />}
                    onClick={() => handleUpgrade(plan.name)}
                    disabled={user?.plan === plan.name}
                    sx={{
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    {user?.plan === plan.name
                      ? t("pricing.current_plan")
                      : plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Paper sx={{ p: 4, mt: 6, textAlign: "center" }}>
          <Typography variant="h6" gutterButton>
            {t("pricing.need_custom")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {t("pricing.contact_sales")}
          </Typography>
          <Button variant="outlined" size="large">
            {t("pricing.contact_us")}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Pricing;

                    