import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const Integrations = () => {
  const { t } = useTranslation();

  const integrations = [
    {
      name: "Slack",
      description: "Automate team communication and notifications.",
    },
    {
      name: "Google Workspace",
      description: "Sync emails, calendars, and documents seamlessly.",
    },
    {
      name: "Salesforce",
      description: "Streamline CRM processes with automated workflows.",
    },
    {
      name: "Trello",
      description: "Automate task management and project tracking.",
    },
    {
      name: "Zapier",
      description: "Connect with thousands of apps via Zapier integration.",
    },
    {
      name: "Dropbox",
      description: "Automate file storage and sharing workflows.",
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
          Integrations
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Connect Gammachuu Qabeenya with your favorite apps to create powerful
          automated workflows.
        </Typography>
        <Grid container spacing={4}>
          {integrations.map((integration, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  p: 3,
                  textAlign: "center",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    variant="h5"
                    gutterBottom
                    sx={{ fontWeight: 600 }}
                  >
                    {integration.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {integration.description}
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

export default Integrations;
