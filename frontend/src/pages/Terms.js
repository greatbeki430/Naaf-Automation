import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const Terms = () => {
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
          Terms of Service
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Understand the terms governing your use of Gammachuu Qabeenya.
        </Typography>
        <Typography variant="body1" paragraph>
          By using Gammachuu Qabeenya, you agree to these Terms of Service,
          which govern your access to and use of our platform.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Use of Service
        </Typography>
        <Typography variant="body1" paragraph>
          You may use our platform to create and manage automated workflows,
          subject to compliance with these terms and applicable laws.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Account Responsibilities
        </Typography>
        <Typography variant="body1" paragraph>
          You are responsible for maintaining the confidentiality of your
          account credentials and for all activities under your account.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Termination
        </Typography>
        <Typography variant="body1" paragraph>
          We reserve the right to terminate or suspend your account for
          violation of these terms.
        </Typography>
        <Typography variant="body1">
          For the full Terms of Service, please contact our support team.
        </Typography>
      </Container>
    </Box>
  );
};

export default Terms;
