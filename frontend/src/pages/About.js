import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const About = () => {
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
          About Gammachuu Qabeenya
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Learn about our mission to empower businesses and individuals with
          no-code automation.
        </Typography>
        <Typography variant="body1" paragraph>
          Gammachuu Qabeenya (Automation Power) is a no-code platform designed
          to simplify and accelerate workflows for businesses, developers, and
          individuals. Our mission is to make automation accessible to everyone,
          regardless of technical expertise, by providing a user-friendly
          interface and powerful integrations.
        </Typography>
        <Typography variant="body1" paragraph>
          Founded in Ethiopia, we aim to bridge the gap between technology and
          productivity, enabling users to connect their favorite apps, automate
          repetitive tasks, and focus on what truly matters. With a commitment
          to 99.9% uptime and enterprise-grade security, we ensure your
          workflows are reliable and secure.
        </Typography>
        <Typography variant="body1">
          Join our community of over 10,000 active users and discover the power
          of automation with Gammachuu Qabeenya.
        </Typography>
      </Container>
    </Box>
  );
};

export default About;
