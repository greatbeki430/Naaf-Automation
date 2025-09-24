import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  MenuItem,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Phone,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    language: "en",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { t } = useTranslation();

  const languages = [
    { value: "en", label: "English" },
    { value: "am", label: "Amharic" },
    { value: "or", label: "Oromo" },
    { value: "ti", label: "Tigrigna" },
  ];

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await register(formData);

    if (result.success) {
      navigate("/login"); // Add this line to redirect to login page
    } else {
      setError(result.message);
    }

    setLoading(false);
  };
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        fullWidth
        label={t("auth.name")}
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Person sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        label={t("auth.email")}
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Email sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        label={t("auth.password")}
        name="password"
        type={showPassword ? "text" : "password"}
        value={formData.password}
        onChange={handleChange}
        required
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Lock sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        label={t("auth.phone")}
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Phone sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        select
        label={t("auth.language")}
        name="language"
        value={formData.language}
        onChange={handleChange}
        sx={{ mb: 3 }}
      >
        {languages.map(option => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={loading}
        sx={{
          py: 1.5,
          borderRadius: 2,
          fontWeight: 600,
          background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
        }}
      >
        {loading ? t("common.loading") : t("auth.register")}
      </Button>

      <Typography
        variant="body2"
        sx={{ textAlign: "center", mt: 3, color: "text.secondary" }}
      >
        {t("auth.have_account")}{" "}
        <Button
          href="/login"
          variant="text"
          onClick={e => {
            e.preventDefault();
            navigate("/login");
          }}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            color: "primary.main",
          }}
        >
          {t("auth.login_here")}
        </Button>
      </Typography>
    </Box>
  );
};

export default RegisterForm;
