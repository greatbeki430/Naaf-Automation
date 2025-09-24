import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from "@mui/material";
import { Check as CheckIcon, Star as StarIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const PlanCard = ({ plan, isCurrentPlan, onUpgrade }) => {
  const { t } = useTranslation();

  return (
    <Card
      sx={{
        height: "100%",
        position: "relative",
        border: plan.popular ? "2px solid" : "1px solid",
        borderColor: plan.popular ? "primary.main" : "divider",
        transform: plan.popular ? "scale(1.02)" : "scale(1)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: plan.popular ? "scale(1.05)" : "scale(1.03)",
          boxShadow: 8,
        },
      }}
    >
      {plan.popular && (
        <Chip
          icon={<StarIcon />}
          label={t("pricing.most_popular")}
          color="primary"
          sx={{
            position: "absolute",
            top: -12,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
      )}

      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h6"
          gutterBottom
          sx={{ fontWeight: 600, textTransform: "capitalize" }}
        >
          {plan.name}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "baseline", mb: 2 }}>
          <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
            {plan.price}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ ml: 1 }}>
            {plan.currency}/{plan.period}
          </Typography>
        </Box>

        <List dense sx={{ mb: 2 }}>
          {plan.features.map((feature, index) => (
            <ListItem key={index} sx={{ px: 0 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <CheckIcon sx={{ color: "success.main", fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText primary={feature} />
            </ListItem>
          ))}
        </List>

        <Button
          fullWidth
          variant={isCurrentPlan ? "outlined" : "contained"}
          size="large"
          onClick={() => onUpgrade(plan.name)}
          disabled={isCurrentPlan}
          sx={{
            borderRadius: 2,
            py: 1.5,
            fontWeight: 600,
          }}
        >
          {isCurrentPlan ? t("pricing.current_plan") : t("pricing.upgrade")}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PlanCard;
