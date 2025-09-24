import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const Privacy = () => {
  const { t } = useTranslation();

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
          Privacy Policy
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Your privacy is important to us. Learn how we protect your data.
        </Typography>
        <Typography variant="body1" paragraph>
          At Gammachuu Qabeenya, we are committed to protecting your personal
          information. This Privacy Policy outlines how we collect, use, and
          safeguard your data when you use our platform.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Data Collection
        </Typography>
        <Typography variant="body1" paragraph>
          We collect information you provide during registration, such as your
          name and email address, as well as data generated from your use of our
          services, including workflow configurations.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Data Usage
        </Typography>
        <Typography variant="body1" paragraph>
          Your data is used to provide and improve our services, personalize
          your experience, and communicate with you about updates and support.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Data Security
        </Typography>
        <Typography variant="body1" paragraph>
          We implement enterprise-grade security measures, including encryption
          and access controls, to protect your data.
        </Typography>
        <Typography variant="body1">
          For the full Privacy Policy, please contact our support team.
        </Typography>
      </Container>
    </Box>
  );
};

export default Privacy;
