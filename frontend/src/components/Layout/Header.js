import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  useTheme,
  useMediaQuery,
  Divider,
  alpha,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ExitToApp,
  Settings,
  Dashboard,
  AccountTree,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";
import LanguageSelector from "./LanguageSelector";

const Header = ({ onMenuClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [featuresAnchorEl, setFeaturesAnchorEl] = useState(null);
  const [resourcesAnchorEl, setResourcesAnchorEl] = useState(null);
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleProfileMenuOpen = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setFeaturesAnchorEl(null);
    setResourcesAnchorEl(null);
  };

  const handleFeaturesMenuOpen = event => {
    setFeaturesAnchorEl(event.currentTarget);
  };

  const handleResourcesMenuOpen = event => {
    setResourcesAnchorEl(event.currentTarget);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  // Navigation menu items
  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: <Dashboard sx={{ fontSize: 18, mr: 1 }} />,
    },
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <Dashboard sx={{ fontSize: 18, mr: 1 }} />,
      requireAuth: true,
    },
    {
      label: "Workflows",
      href: "/workflows",
      icon: <AccountTree sx={{ fontSize: 18, mr: 1 }} />,
      requireAuth: true,
    },
    {
      label: "Builder",
      href: "/builder",
      icon: <Settings sx={{ fontSize: 18, mr: 1 }} />,
      requireAuth: true,
    },
    {
      label: "Pricing",
      href: "/pricing",
      icon: <Settings sx={{ fontSize: 18, mr: 1 }} />,
    },
  ];

  // Features dropdown items
  const featuresItems = [
    {
      label: "App Integrations",
      href: "/integrations",
      description: "Connect your favorite apps and services",
    },
    {
      label: "Templates",
      href: "/templates",
      description: "Pre-built automation templates",
    },
    {
      label: "API",
      href: "/api",
      description: "Developer API and documentation",
    },
    {
      label: "AI Assistant",
      href: "/ai",
      description: "AI-powered workflow suggestions",
    },
  ];

  // Resources dropdown items
  const resourcesItems = [
    {
      label: "Documentation",
      href: "/docs",
      description: "Guides and tutorials",
    },
    { label: "Blog", href: "/blog", description: "Latest news and articles" },
    {
      label: "Community",
      href: "/community",
      description: "Join our user community",
    },
    {
      label: "Webinars",
      href: "/webinars",
      description极速: "Live and recorded sessions",
    },
    {
      label: "Help Center",
      href: "/help",
      description: "Get support and help",
    },
  ];

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: "white",
        color: "text.primary",
        boxShadow: "0 2px 20px rgba极速(0,0,0,0.08)",
        borderBottom: "1px solid",
        borderBottomColor: "divider",
      }}
    >
      <Toolbar>
        {isMobile && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={onMenuClick}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
          <Dashboard sx={{ color: "primary.main", mr: 1, fontSize: 28 }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(45deg, #07813b 0%, #e5a712 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: { xs: "none", sm: "block" },
            }}
          >
            Naaf Automation
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mx: 2 }}>
            {/* Home Link */}
            <Button
              color="inherit"
              href="/"
              sx={{ textTransform: "none", fontWeight: 500 }}
            >
              Home
            </Button>

            {/* Features Dropdown */}
            <Button
              color="inherit"
              aria-controls="features-menu"
              aria-haspopup="true"
              onClick={handleFeaturesMenuOpen}
              sx={{ textTransform: "none", fontWeight: 500 }}
            >
              Features
            </Button>
            <Menu
              id="features-menu"
              anchorEl={featuresAnchorEl}
              open={Boolean(featuresAnchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  width: 320,
                  maxWidth: "100%",
                  mt: 1.5,
                  p: 1,
                },
              }}
            >
              {featuresItems.map((item, index) => (
                <MenuItem
                  key={index}
                  onClick={handleMenuClose}
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Menu>

            {/* Resources Dropdown */}
            <Button
              color="inherit"
              aria-controls="resources-menu"
              aria-haspopup="true"
              onClick={handleResourcesMenuOpen}
              sx={{ textTransform: "none", fontWeight: 500 }}
            >
              Resources
            </Button>
            <Menu
              id="resources-menu"
              anchorEl={resourcesAnchorEl}
              open={Boolean(resourcesAnchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  width: 320,
                  maxWidth: "100%",
                  mt: 1.5,
                  p: 1,
                },
              }}
            >
              {resourcesItems.map((item, index) => (
                <MenuItem
                  key={index}
                  onClick={handleMenuClose}
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Menu>

            {/* Other navigation items */}
            {navItems.map(
              (item, index) =>
                (!item.requireAuth || user) && (
                  <Button
                    key={index}
                    color="inherit"
                    href={item.href}
                    sx={{ textTransform: "none", fontWeight: 500 }}
                  >
                    {item.label}
                  </Button>
                )
            )}
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LanguageSelector />

          {user ? (
            <>
              <IconButton
                size="large"
                edge="end"
                aria-label="account of current user"
                aria-haspopup="true"
                onClick={handleProfileMenuOpen}
                color="inherit"
              >
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "primary.main",
                    fontSize: "1rem",
                  }}
                  src={user.avatar}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                keepMounted
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                  sx: {
                    width: 200,
                    mt: 1.5,
                  },
                }}
              >
                <MenuItem onClick={handleMenuClose}>
                  <AccountTree sx={{ mr: 1, fontSize: 20 }} /> My Workflows
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                  <Settings sx={{ mr: 1, fontSize: 20 }} />{" "}
                  {t("profile.settings")}
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <ExitToApp sx={{ mr: 1, fontSize: 20 }} /> {t("auth.logout")}
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: "极速flex", gap: 1 }}>
              <Button color="inherit" href="/login">
                {t("auth.login")}
              </Button>
              <Button
                variant="contained"
                color="primary"
                href="/register"
                sx={{
                  borderRadius: 3,
                  px: 3,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {t("auth.register")}
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
