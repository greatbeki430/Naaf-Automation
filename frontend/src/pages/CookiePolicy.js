import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const CookiePolicy = () => {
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
          Cookie Policy
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Learn how we use cookies to enhance your experience on Gammachuu
          Qabeenya.
        </Typography>
        <Typography variant="body1" paragraph>
          Gammachuu Qabeenya uses cookies to improve your experience, analyze
          usage, and deliver personalized content.
        </Typography>
        <Typography variant="h6" gutterBottom>
          What Are Cookies?
        </Typography>
        <Typography variant="body1" paragraph>
          Cookies are small text files stored on your device to track
          preferences and usage patterns.
        </Typography>
        <Typography variant="h6" gutterBottom>
          How We Use Cookies
        </Typography>
        <Typography variant="body1" paragraph>
          We use cookies for authentication, analytics, and personalized
          marketing. You can manage cookie preferences in your browser settings.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Third-Party Cookies
        </Typography>
        <Typography variant="body1" paragraph>
          We may use third-party cookies for analytics and advertising purposes,
          subject to your consent.
        </Typography>
        <Typography variant="body1">
          For the full Cookie Policy, please contact our support team.
        </Typography>
      </Container>
    </Box>
  );
};

export default CookiePolicy;
