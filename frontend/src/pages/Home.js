import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Fade,
  Slide,
  Zoom,
  useTheme,
  alpha,
  IconButton,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  MobileStepper,
} from "@mui/material";
import {
  RocketLaunch as RocketIcon,
  AutoAwesome as AutoAwesomeIcon,
  ConnectWithoutContact as ConnectIcon,
  TrendingUp as TrendingIcon,
  Security as SecurityIcon,
  Schedule as ScheduleIcon,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Dashboard,
  Menu as MenuIcon,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  PlayArrow,
  CheckCircle,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { t } = useTranslation();
  // const { user } = useAuth();
  const theme = useTheme();
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setAnimate(true);
    const timer = setInterval(() => {
      setActiveStep(prevStep => (prevStep + 1) % carouselItems.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNext = () => {
    setActiveStep(prevStep => (prevStep + 1) % carouselItems.length);
  };

  const handleBack = () => {
    setActiveStep(
      prevStep => (prevStep - 1 + carouselItems.length) % carouselItems.length
    );
  };

  const menuItems = [
    { text: "Home", path: "/" },
    { text: "Features", path: "/features" },
    { text: "Pricing", path: "/pricing" },
    { text: "Integrations", path: "/integrations" },
    { text: "About", path: "/about" },
    { text: "Blog", path: "/blog" },
    { text: "Contact", path: "/contact" },
  ];

  const carouselItems = [
    {
      title: "No-Code Automation",
      description:
        "Create powerful workflows without writing a single line of code",
      icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: "#ffffff" }} />,
      color: "linear-gradient(135deg, #e5a712 0%, #f8c347 100%)",
    },
    {
      title: "100+ App Integrations",
      description: "Connect your favorite tools and services seamlessly",
      icon: <ConnectIcon sx={{ fontSize: 40, color: "#ffffff" }} />,
      color: "linear-gradient(135deg, #34a56d 0%, #07813b 100%)",
    },
    {
      title: "AI-Powered Suggestions",
      description:
        "Get intelligent recommendations for optimizing your workflows",
      icon: <TrendingIcon sx={{ fontSize: 40, color: "#ffffff" }} />,
      color: "linear-gradient(135deg, #6A0DAD 0%, #764ba2 100%)",
    },
    {
      title: "Enterprise-Grade Security",
      description: "Your data is protected with bank-level security measures",
      icon: <SecurityIcon sx={{ fontSize: 40, color: "#ffffff" }} />,
      color: "linear-gradient(135deg, #FF6B35 0%, #FF8066 100%)",
    },
  ];

  const features = [
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.automation.title") || "No-Code Automation",
      description:
        t("home.features.automation.description") ||
        "Build complex workflows with a simple drag-and-drop interface",
      color: theme.palette.primary.main,
    },
    {
      icon: <ConnectIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.integration.title") || "App Integrations",
      description:
        t("home.features.integration.description") ||
        "Connect over 100 apps like Slack, Google, and Salesforce",
      color: theme.palette.secondary.main,
    },
    {
      icon: <TrendingIcon sx={{ fontSize: 50 }} />,
      title: t("home.features.productivity.title") || "Boost Productivity",
      description:
        t("home.features.productivity.description") ||
        "Automate repetitive tasks to focus on what matters",
      color: "#6A0DAD",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 50 }} />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime guarantee",
      color: "#FF6B35",
    },
    {
      icon: <ScheduleIcon sx={{ fontSize: 50 }} />,
      title: "24/7 Monitoring",
      description: "Your workflows run smoothly around the clock",
      color: "#00C9A7",
    },
    {
      icon: <RocketIcon sx={{ fontSize: 50 }} />,
      title: "Lightning Fast",
      description: "Execute actions in milliseconds with our optimized engine",
      color: "#FF8066",
    },
  ];

  const stats = [
    { number: "10K+", label: "Active Users" },
    { number: "500K+", label: "Workflows Created" },
    // { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support" },
  ];

  const footerLinks = [
    {
      title: "Product",
      links: [
        { text: "Features", path: "/features" },
        { text: "Pricing", path: "/pricing" },
        { text: "Integrations", path: "/integrations" },
        { text: "Updates", path: "/updates" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "About", path: "/about" },
        { text: "Blog", url: "https://blog.gammachuuqabeenya.com" },
        { text: "Careers", path: "/careers" },
        { text: "Press", path: "/press" },
      ],
    },
    {
      title: "Support",
      links: [
        { text: "Help Center", url: "https://help.gammachuuqabeenya.com" },
        { text: "Contact", path: "/contact" },
        { text: "Documentation", url: "https://docs.gammachuuqabeenya.com" },
        { text: "Status", url: "https://status.gammachuuqabeenya.com" },
      ],
    },
    {
      title: "Legal",
      links: [
        { text: "Privacy", path: "/privacy" },
        { text: "Terms", path: "/terms" },
        { text: "Security", path: "/security" },
        { text: "Compliance", path: "/compliance" },
      ],
    },
  ];

  const drawer = (
    <Box sx={{ width: 250, p: 2 }}>
      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
          >
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", width: "100%", overflow: "hidden" }}>
      {/* Header */}
      <AppBar
        position="fixed"
        sx={{
          background: "#ffffff",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar>
          <Dashboard sx={{ color: "primary.main", mr: 1, fontSize: 28 }} />
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 700, color: "#07813b" }}
          >
            Naaf Automation
          </Typography>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {menuItems.map((item, index) => (
              <Button
                key={index}
                color="inherit"
                onClick={() => navigate(item.path)}
                sx={{
                  fontWeight: 500,
                  color: "#07813b",
                  "&:hover": {
                    backgroundColor: alpha("#07813b", 0.1),
                  },
                }}
              >
                {item.text}
              </Button>
            ))}
          </Box>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1, ml: 2 }}>
            <Button
              color="inherit"
              onClick={() => navigate("/login")}
              sx={{
                fontWeight: 500,
                color: "#07813b",
              }}
            >
              Login
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/register")}
              sx={{
                borderRadius: 3,
                px: 3,
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Sign Up
            </Button>
          </Box>
          <IconButton
            color="inherit"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ display: { md: "none" }, color: "#07813b" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        {drawer}
      </Drawer>

      {/* Hero Section with Feature Carousel */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background: `
            linear-gradient(135deg, #667eea 0%, #764ba2 20%, #6A0DAD 40%, #07813b 60%, #34a56d 80%, #e5a712 100%)
          `,
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(ellipse at 20% 20%, ${alpha(
                "#FF6B35",
                0.3
              )} 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, ${alpha(
                "#00C9A7",
                0.3
              )} 0%, transparent 50%),
              radial-gradient(ellipse at 40% 40%, ${alpha(
                "#764ba2",
                0.2
              )} 0%, transparent 50%),
              radial-gradient(circle at 90% 10%, ${alpha(
                "#e5a712",
                0.2
              )} 0%, transparent 30%),
              radial-gradient(circle at 10% 90%, ${alpha(
                "#07813b",
                0.2
              )} 0%, transparent 30%)
            `,
            zIndex: 1,
          },
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")
            `,
            opacity: 0.3,
            zIndex: 2,
          },
          pt: "64px",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            overflow: "hidden",
            lineHeight: 0,
          }}
        >
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            style={{
              display: "block",
              width: "calc(100% + 1.3px)",
              height: "90px",
              transform: "rotate(180deg)",
            }}
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              style={{ fill: theme.palette.background.paper }}
            ></path>
          </svg>
        </Box>

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 4 }}>
          <Fade in={animate} timeout={1000}>
            <Box sx={{ textAlign: "center", color: "white" }}>
              <Typography
                variant="h1"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  mt: 5,
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  background: "linear-gradient(45deg, #fff 30%, #f0f0f0 90%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
              >
                Automate Your World
              </Typography>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  fontWeight: 300,
                  maxWidth: "600px",
                  mx: "auto",
                }}
              >
                Connect your apps, automate workflows, and focus on what really
                matters. No coding required.
              </Typography>

              <Box sx={{ maxWidth: 600, mx: "auto", my: 6 }}>
                <Card
                  sx={{
                    background: carouselItems[activeStep].color,
                    color: "white",
                    p: 4,
                    borderRadius: 4,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                    minHeight: 200,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Box
                      sx={{ display: "flex", justifyContent: "center", mb: 3 }}
                    >
                      {carouselItems[activeStep].icon}
                    </Box>
                    <Typography
                      variant="h4"
                      component="h3"
                      gutterBottom
                      sx={{ fontWeight: 700 }}
                    >
                      {carouselItems[activeStep].title}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ opacity: 0.9, fontWeight: 300 }}
                    >
                      {carouselItems[activeStep].description}
                    </Typography>
                  </CardContent>
                </Card>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mt: 3,
                  }}
                >
                  <IconButton onClick={handleBack} sx={{ color: "white" }}>
                    <KeyboardArrowLeft />
                  </IconButton>
                  <MobileStepper
                    variant="dots"
                    steps={carouselItems.length}
                    position="static"
                    activeStep={activeStep}
                    sx={{
                      background: "transparent",
                      flexGrow: 1,
                      maxWidth: 150,
                      "& .MuiMobileStepper-dot": {
                        backgroundColor: alpha("#fff", 0.4),
                        "&.Mui-active": {
                          backgroundColor: "#fff",
                        },
                      },
                    }}
                    nextButton={null}
                    backButton={null}
                  />
                  <IconButton onClick={handleNext} sx={{ color: "white" }}>
                    <KeyboardArrowRight />
                  </IconButton>
                </Box>
              </Box>

              <Box
                sx={{
                  mt: 6,
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: 4,
                }}
              >
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: alpha("#219e08ff", 0.7),
                    borderRadius: 2,
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                    }}
                  >
                    <CheckCircle sx={{ mr: 1, color: "#e5a712" }} /> 100+
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#ffffff", opacity: 0.9 }}
                  >
                    App Integrations
                  </Typography>
                </Box>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: alpha("#c0328cff", 0.7),
                    borderRadius: 2,
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                    }}
                  >
                    <PlayArrow sx={{ mr: 1, color: "#34a56d" }} /> 10M+
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#ffffff", opacity: 0.9 }}
                  >
                    Tasks Automated
                  </Typography>
                </Box>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 2,
                    backgroundColor: alpha("#580624ff", 0.7),
                    borderRadius: 2,
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                    }}
                  >
                    <SecurityIcon sx={{ mr: 1, color: "#FF6B35" }} /> 99.9%
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#ffffff", opacity: 0.9 }}
                  >
                    Uptime Guarantee
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 8, backgroundColor: "background.paper" }}>
        <Container maxWidth="lg">
          <Slide in={animate} timeout={800} direction="up">
            <Grid container spacing={4} justifyContent="center">
              {stats.map((stat, index) => (
                <Grid item xs={6} md={3} key={index}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h3"
                      component="div"
                      sx={{ fontWeight: 700, color: "primary.main", mb: 1 }}
                    >
                      {stat.number}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Slide>
        </Container>
      </Box>

      {/* Features Section */}
      <Box
        sx={{
          py: 15,
          backgroundColor: "background.default",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -50,
            width: 400,
            height: 400,
            background: `radial-gradient(circle, ${alpha(
              theme.palette.primary.light,
              0.1
            )} 0%, transparent 70%)`,
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -100,
            left: -50,
            width: 400,
            height: 400,
            background: `radial-gradient(circle, ${alpha(
              theme.palette.secondary.light,
              0.1
            )} 0%, transparent 70%)`,
            zIndex: 0,
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Fade in={animate} timeout={1000}>
            <Box sx={{ textAlign: "center", mb: 12 }}>
              <Typography
                variant="h2"
                component="h2"
                gutterBottom
                sx={{
                  fontWeight: 800,
                  background:
                    "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: { xs: "2.2rem", md: "3rem" },
                }}
              >
                Why Choose Naaf Automation?
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                  maxWidth: "700px",
                  mx: "auto",
                  mt: 2,
                  fontSize: { xs: "1rem", md: "1.2rem" },
                }}
              >
                Powerful features designed to streamline your workflow and boost
                productivity
              </Typography>
            </Box>
          </Fade>
          <Grid
            container
            spacing={5}
            justifyContent="center"
            alignItems="stretch"
          >
            {features.map((feature, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                lg={4}
                key={index}
                sx={{ display: "flex" }}
              >
                <Zoom in={animate} timeout={800 + index * 200}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      p: 4,
                      textAlign: "center",
                      border: "none",
                      background:
                        "linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)",
                      boxShadow: "0 15px 50px rgba(0,0,0,0.08)",
                      borderRadius: 4,
                      transition:
                        "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      position: "relative",
                      overflow: "hidden",
                      "&:hover": {
                        transform: "translateY(-15px) scale(1.03)",
                        boxShadow: "0 30px 70px rgba(0,0,0,0.15)",
                        "& .feature-icon": {
                          transform: "scale(1.15) rotate(5deg)",
                          background: `linear-gradient(145deg, ${alpha(
                            feature.color,
                            0.2
                          )} 0%, ${alpha(feature.color, 0.1)} 100%)`,
                        },
                        "&::before": {
                          opacity: 1,
                          width: "100%",
                        },
                      },
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "0%",
                        height: 5,
                        background: `linear-gradient(90deg, ${
                          feature.color
                        } 0%, ${alpha(feature.color, 0.7)} 100%)`,
                        transition: "all 0.5s ease",
                        opacity: 0,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        color: feature.color,
                        mb: 4,
                        display: "flex",
                        justifyContent: "center",
                        transition: "all 0.4s ease",
                      }}
                      className="feature-icon"
                    >
                      <Box
                        sx={{
                          p: 2.5,
                          borderRadius: "50%",
                          background: `linear-gradient(145deg, ${alpha(
                            feature.color,
                            0.15
                          )} 0%, ${alpha(feature.color, 0.05)} 100%)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 90,
                          height: 90,
                          boxShadow: `0 5px 15px ${alpha(feature.color, 0.2)}`,
                        }}
                      >
                        {feature.icon}
                      </Box>
                    </Box>
                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{
                        fontWeight: 700,
                        mb: 3,
                        color: "text.primary",
                        fontSize: { xs: "1.4rem", md: "1.5rem" },
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.7,
                        flexGrow: 1,
                        fontSize: { xs: "0.95rem", md: "1rem" },
                      }}
                    >
                      {feature.description}
                    </Typography>
                    <Box sx={{ mt: 4 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 4,
                          background: `linear-gradient(90deg, ${
                            feature.color
                          } 0%, ${alpha(feature.color, 0.5)} 100%)`,
                          borderRadius: 2,
                          mx: "auto",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </Box>
                  </Card>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 12,
          background: `
            linear-gradient(135deg, #6A0DAD 0%, #764ba2 100%),
            radial-gradient(ellipse at 30% 70%, ${alpha(
              "#e5a712",
              0.2
            )} 0%, transparent 50%),
            radial-gradient(ellipse at 70% 30%, ${alpha(
              "#34a56d",
              0.2
            )} 0%, transparent 50%)
          `,
          backgroundBlendMode: "overlay",
          color: "white",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
          <Fade in={animate} timeout={1000}>
            <Box>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 700, mb: 3 }}
              >
                Ready to Transform Your Workflow?
              </Typography>
              <Typography
                variant="h6"
                sx={{ mb: 4, opacity: 0.9, fontWeight: 300 }}
              >
                Join thousands of users who automate their tasks with Gammachuu
                Qabeenya. Start your free trial today.
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/register")}
                sx={{
                  backgroundColor: "white",
                  color: "primary.main",
                  px: 6,
                  py: 2,
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  borderRadius: 3,
                  "&:hover": {
                    backgroundColor: "grey.100",
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Get Started Free
              </Button>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Footer Section */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background: `
            linear-gradient(135deg, #07813b 0%, #34a56d 100%),
            radial-gradient(ellipse at 20% 80%, ${alpha(
              "#e5a712",
              0.2
            )} 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, ${alpha(
              "#6A0DAD",
              0.2
            )} 0%, transparent 50%)
          `,
          backgroundBlendMode: "overlay",
          color: "white",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "100px",
            background: `
              radial-gradient(ellipse at 50% -50%, ${alpha(
                "#ffffff",
                0.2
              )} 0%, transparent 70%)
            `,
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            overflow: "hidden",
            lineHeight: 0,
          }}
        >
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            style={{
              display: "block",
              width: "calc(100% + 1.3px)",
              height: "50px",
            }}
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V0H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              style={{ fill: theme.palette.background.default }}
            ></path>
          </svg>
        </Box>

        <Container
          maxWidth="lg"
          sx={{ position: "relative", zIndex: 3, pt: 8, pb: 6 }}
        >
          <Grid container spacing={5}>
            <Grid item xs={12} md={4}>
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    background: "linear-gradient(45deg, #fff 30%, #f0f0f0 90%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Naaf Automation
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, opacity: 0.9 }}>
                  Automate your workflows and focus on what really matters. No
                  coding required.
                </Typography>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <IconButton
                    sx={{
                      color: "white",
                      backgroundColor: alpha("#fff", 0.1),
                      "&:hover": { backgroundColor: alpha("#fff", 0.2) },
                    }}
                    href="https://facebook.com"
                    target="_blank"
                  >
                    <Facebook />
                  </IconButton>
                  <IconButton
                    sx={{
                      color: "white",
                      backgroundColor: alpha("#fff", 0.1),
                      "&:hover": { backgroundColor: alpha("#fff", 0.2) },
                    }}
                    href="https://twitter.com"
                    target="_blank"
                  >
                    <Twitter />
                  </IconButton>
                  <IconButton
                    sx={{
                      color: "white",
                      backgroundColor: alpha("#fff", 0.1),
                      "&:hover": { backgroundColor: alpha("#fff", 0.2) },
                    }}
                    href="https://linkedin.com"
                    target="_blank"
                  >
                    <LinkedIn />
                  </IconButton>
                  <IconButton
                    sx={{
                      color: "white",
                      backgroundColor: alpha("#fff", 0.1),
                      "&:hover": { backgroundColor: alpha("#fff", 0.2) },
                    }}
                    href="https://instagram.com"
                    target="_blank"
                  >
                    <Instagram />
                  </IconButton>
                </Box>
              </Box>
            </Grid>
            {footerLinks.map((section, index) => (
              <Grid item xs={6} md={2} key={index}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  {section.title}
                </Typography>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {section.links.map((link, linkIndex) => (
                    <Typography
                      key={linkIndex}
                      variant="body2"
                      onClick={() => {
                        if (link.path) navigate(link.path);
                        else if (link.url) window.open(link.url, "_blank");
                      }}
                      sx={{
                        opacity: 0.8,
                        cursor: "pointer",
                        transition: "opacity 0.2s",
                        "&:hover": { opacity: 1 },
                      }}
                    >
                      {link.text}
                    </Typography>
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box
            sx={{
              borderTop: `1px solid ${alpha("#fff", 0.1)}`,
              mt: 6,
              pt: 4,
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              © {new Date().getFullYear()} Naaf Automation. All rights reserved.
            </Typography>
            <Box sx={{ display: "flex", gap: 3 }}>
              <Typography
                variant="body2"
                onClick={() => navigate("/privacy")}
                sx={{
                  opacity: 0.7,
                  cursor: "pointer",
                  "&:hover": { opacity: 1 },
                }}
              >
                Privacy Policy
              </Typography>
              <Typography
                variant="body2"
                onClick={() => navigate("/terms")}
                sx={{
                  opacity: 0.7,
                  cursor: "pointer",
                  "&:hover": { opacity: 1 },
                }}
              >
                Terms of Service
              </Typography>
              <Typography
                variant="body2"
                onClick={() => navigate("/cookie-policy")}
                sx={{
                  opacity: 0.7,
                  cursor: "pointer",
                  "&:hover": { opacity: 1 },
                }}
              >
                Cookie Policy
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
