import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

const Press = () => {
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
          Press & Media
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Access our media kit and press releases to learn more about Gammachuu
          Qabeenya.
        </Typography>
        <Typography variant="body1" paragraph>
          Gammachuu Qabeenya is making waves in the no-code automation space.
          Our platform empowers businesses and individuals to automate workflows
          with ease, and we’re excited to share our story with the world.
        </Typography>
        <Typography variant="body1" paragraph>
          For press inquiries, please contact our media team.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          href="mailto:press@gammachuuqabeenya.com"
          sx={{ borderRadius: 2 }}
        >
          Contact Media Team
        </Button>
      </Container>
    </Box>
  );
};

export default Press;
