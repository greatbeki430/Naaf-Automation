import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import { useAuth } from "./contexts/AuthContext";
import { NavigationProvider } from "./contexts/NavigationContext";
import Header from "./components/Layout/Header";
import Sidebar from "./components/Layout/Sidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Workflows from "./pages/Workflows";
import Builder from "./pages/Builder";
import Pricing from "./pages/Pricing";
import Home from "./pages/Home";
// New page components
import Features from "./pages/Features";
import Integrations from "./pages/Integrations";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Updates from "./pages/Updates";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import Compliance from "./pages/Compliance";
import DashboardLayout from "./components/Layout/DashboardLayout";

function App() {
  const { user, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const headerHeight = "64px";

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const showHeader = user || location.pathname !== "/";

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Box>Loading...</Box>
      </Box>
    );
  }

  return (
    <NavigationProvider>
      <Box
        sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        {showHeader && <Header onMenuClick={handleDrawerToggle} />}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            mt: showHeader ? headerHeight : 0,
            minHeight: showHeader ? `calc(100vh - ${headerHeight})` : "100vh",
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/features" element={<Features />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/security" element={<Security />} />
            <Route path="/compliance" element={<Compliance />} />
            {user ? (
              <>
                // In App.js, replace the dashboard route with:
                <Route
                  path="/dashboard"
                  element={
                    <DashboardLayout
                      mobileOpen={mobileOpen}
                      onDrawerToggle={handleDrawerToggle}
                    >
                      <Dashboard />
                    </DashboardLayout>
                  }
                />
                <Route
                  path="/workflows"
                  element={
                    <Box sx={{ display: "flex", minHeight: "100vh" }}>
                      <Sidebar
                        mobileOpen={mobileOpen}
                        onDrawerToggle={handleDrawerToggle}
                      />
                      <Box
                        sx={{
                          flexGrow: 1,
                          p: { xs: 2, sm: 3 },
                          width: { sm: `calc(100% - 240px)` },
                          ml: { sm: "240px" },
                          backgroundColor: "background.default",
                        }}
                      >
                        <Workflows />
                      </Box>
                    </Box>
                  }
                />
                <Route
                  path="/builder"
                  element={
                    <Box sx={{ display: "flex", minHeight: "100vh" }}>
                      <Sidebar
                        mobileOpen={mobileOpen}
                        onDrawerToggle={handleDrawerToggle}
                      />
                      <Box
                        sx={{
                          flexGrow: 1,
                          p: { xs: 2, sm: 3 },
                          width: { sm: `calc(100% - 240px)` },
                          ml: { sm: "240px" },
                          backgroundColor: "background.default",
                        }}
                      >
                        <Builder />
                      </Box>
                    </Box>
                  }
                />
                <Route
                  path="/pricing"
                  element={
                    <Box sx={{ display: "flex", minHeight: "100vh" }}>
                      <Sidebar
                        mobileOpen={mobileOpen}
                        onDrawerToggle={handleDrawerToggle}
                      />
                      <Box
                        sx={{
                          flexGrow: 1,
                          p: { xs: 2, sm: 3 },
                          width: { sm: `calc(100% - 240px)` },
                          ml: { sm: "240px" },
                          backgroundColor: "background.default",
                        }}
                      >
                        <Pricing />
                      </Box>
                    </Box>
                  }
                />
              </>
            ) : (
              <>
                <Route path="/dashboard" element={<Home />} />
                <Route path="/workflows" element={<Home />} />
                <Route path="/builder" element={<Home />} />
                <Route path="/pricing" element={<Home />} />
              </>
            )}
            <Route path="*" element={user ? <Dashboard /> : <Home />} />
          </Routes>
        </Box>
      </Box>
    </NavigationProvider>
  );
}

export default App;
