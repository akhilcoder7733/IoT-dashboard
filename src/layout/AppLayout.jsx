import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MobileDrawer from "./components/MobileDrawer";


const LayoutContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "100vh",
  background: theme.custom.colors.background.secondary,
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(3),
  gap: theme.spacing(3),
  overflow: "auto",
  
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },
  
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  }
}));

const PageContent = styled(Box)(({ theme }) => ({
  flex: 1,
  background: theme.custom.gradients.softSurface,
  borderRadius: theme.custom.radii.lg,
  boxShadow: theme.custom.shadows.level1,
  padding: theme.spacing(3),
  
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },
  
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  }
}));

const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <LayoutContainer>
      <Sidebar />

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <ContentWrapper>
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        <PageContent>
          <Outlet />
        </PageContent>
      </ContentWrapper>
    </LayoutContainer>
  );
};


export default AppLayout;
