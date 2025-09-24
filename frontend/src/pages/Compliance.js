import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const Compliance = () => {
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
          Compliance
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Our commitment to regulatory compliance ensures your trust in our
          platform.
        </Typography>
        <Typography variant="body1" paragraph>
          Gammachuu Qabeenya adheres to global data protection and privacy
          regulations to ensure your data is handled responsibly.
        </Typography>
        <Typography variant="h6" gutterBottom>
          GDPR Compliance
        </Typography>
        <Typography variant="body1" paragraph>
          We comply with the General Data Protection Regulation (GDPR) for users
          in the European Union.
        </Typography>
        <Typography variant="h6" gutterBottom>
          CCPA Compliance
        </Typography>
        <Typography variant="body1" paragraph>
          We adhere to the California Consumer Privacy Act (CCPA) for California
          residents.
        </Typography>
        <Typography variant="h6" gutterBottom>
          Data Protection
        </Typography>
        <Typography variant="body1" paragraph>
          Our platform implements robust data protection measures to comply with
          international standards.
        </Typography>
        <Typography variant="body1">
          For more details on our compliance policies, please contact our
          support team.
        </Typography>
      </Container>
    </Box>
  );
};

export default Compliance;
