// components/Layout/DashboardLayout.js
import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = ({ children, mobileOpen, onDrawerToggle }) => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Header onMenuClick={onDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onDrawerToggle={onDrawerToggle} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - 240px)` },
          ml: { sm: "240px" },
          mt: "64px", // Header height
          backgroundColor: "background.default",
          minHeight: "calc(100vh - 64px)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;
