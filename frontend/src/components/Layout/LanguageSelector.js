import React, { useState } from "react";
import {
  IconButton,
  Menu,
  MenuItem,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import { Language } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";

const languages = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "am", name: "Amharic", nativeName: "አማርኛ" },
  { code: "or", name: "Oromo", nativeName: "Afaan Oromoo" },
  { code: "ti", name: "Tigrigna", nativeName: "ትግርኛ" },
];

const LanguageSelector = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { i18n } = useTranslation();
  const { user, updateProfile } = useAuth();
  const theme = useTheme();

  const handleMenuOpen = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const changeLanguage = async lng => {
    await i18n.changeLanguage(lng);

    if (user) {
      await updateProfile({ language: lng });
    }

    handleMenuClose();
  };

  const currentLanguage =
    languages.find(lang => lang.code === i18n.language) || languages[0];

  return (
    <Box>
      <IconButton
        size="large"
        aria-label="change language"
        aria-controls="language-menu"
        aria-haspopup="true"
        onClick={handleMenuOpen}
        sx={{
          color: "text.primary",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          p: 1,
          "&:hover": {
            backgroundColor: "action.hover",
          },
        }}
      >
        <Language sx={{ fontSize: 20, mr: 0.5 }} />
        <Typography
          variant="body2"
          sx={{ textTransform: "uppercase", fontWeight: 600 }}
        >
          {currentLanguage.code}
        </Typography>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            borderRadius: 2,
            boxShadow: theme.shadows[3],
          },
        }}
      >
        {languages.map(language => (
          <MenuItem
            key={language.code}
            onClick={() => changeLanguage(language.code)}
            selected={i18n.language === language.code}
            sx={{
              py: 1.5,
              "&.Mui-selected": {
                backgroundColor: "primary.light",
                color: "white",
                "&:hover": {
                  backgroundColor: "primary.main",
                },
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, minWidth: 40 }}
              >
                {language.code.toUpperCase()}
              </Typography>
              <Box sx={{ flexGrow: 1, ml: 2 }}>
                <Typography variant="body2" fontWeight="medium">
                  {language.nativeName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {language.name}
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default LanguageSelector;
