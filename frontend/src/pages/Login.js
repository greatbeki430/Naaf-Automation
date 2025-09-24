import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import LoginForm from "../components/Auth/LoginForm";

const Login = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `
      radial-gradient(circle at 10% 20%, rgba(5, 105, 48, 0.8) 0%, transparent 20%),
      radial-gradient(circle at 90% 80%, rgba(52, 165, 109, 0.6) 0%, transparent 20%),
      radial-gradient(circle at 50% 50%, rgba(229, 167, 18, 0.4) 0%, transparent 30%),
      linear-gradient(135deg, #07813b 0%, #34a56d 100%)
    `,
        p: 0,
        m: 0,
        width: "100%",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
        radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 15%),
        radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 15%)
      `,
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={24}
          sx={{
            p: isMobile ? 3 : 4,
            borderRadius: 4,
            background: "white",
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(45deg, #07813b 0%, #e5a712 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              Naaf Automation
            </Typography>
            <Typography variant="h6" sx={{ color: "text.secondary", mb: 2 }}>
              {t("app.description")}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {t("auth.login_to_continue")}
            </Typography>
          </Box>

          <LoginForm />
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
