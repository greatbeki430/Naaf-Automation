import React from "react";
import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const Updates = () => {
  const { t } = useTranslation();

  const updates = [
    {
      date: "2025-09-01",
      title: "Version 2.0 Released",
      description:
        "Added support for 20 new app integrations and improved AI suggestions.",
    },
    {
      date: "2025-08-15",
      title: "Performance Enhancements",
      description:
        "Reduced workflow execution time by 30% with our optimized engine.",
    },
    {
      date: "2025-07-10",
      title: "New Pricing Plans",
      description:
        "Introduced Starter and Business plans with enhanced features.",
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
          Product Updates
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Stay updated with the latest features and improvements to Gammachuu
          Qabeenya.
        </Typography>
        <List>
          {updates.map((update, index) => (
            <ListItem
              key={index}
              sx={{ borderBottom: "1px solid #eee", py: 2 }}
            >
              <ListItemText
                primary={update.title}
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {update.date}
                    </Typography>
                    <Typography variant="body1">
                      {update.description}
                    </Typography>
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
      </Container>
    </Box>
  );
};

export default Updates;
