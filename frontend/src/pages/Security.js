import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const Security = () => {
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
          Security
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Learn about the security measures we take to protect your data.
        </Typography>
        <Typography variant="body1" paragraph>
          At Gammachuu Qabeenya, we prioritize the security of your data with
          enterprise-grade measures.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Encryption
        </Typography>
        <Typography variant="body1" paragraph>
          All data transmitted through our platform is encrypted using
          industry-standard protocols (e.g., TLS 1.3).
        </Typography>
        <Typography variant="h6" gutterBottom>
          Access Controls
        </Typography>
        <Typography variant="body1" paragraph>
          We implement strict access controls to ensure only authorized users
          can access your data.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Compliance
        </Typography>
        <Typography variant="body1" paragraph>
          Our platform complies with GDPR, CCPA, and other relevant regulations.
        </Typography>
        <Typography variant="body1">
          For detailed security information, please contact our support team.
        </Typography>
      </Container>
    </Box>
  );
};

export default Security;
