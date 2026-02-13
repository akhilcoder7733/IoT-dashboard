import React from "react";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { NavLink } from "react-router-dom";

const SidebarContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== "mobile",
})(({ theme, mobile }) => ({
  width: 260,
  padding: theme.spacing(3),
  background: theme.custom.gradients.main,
  borderTopRightRadius: mobile ? 0 : theme.custom.radii.lg,
  borderBottomRightRadius: mobile ? 0 : theme.custom.radii.lg,
  boxShadow: theme.custom.shadows.level2,
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(4),

  [theme.breakpoints.down("sm")]: {
    display: mobile ? "flex" : "none",
  },
}));


const GlowOverlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  inset: 0,
  background: theme.custom.colors.glass,
  pointerEvents: "none",
}));

const Logo = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: "#ffffff",
  letterSpacing: 1,
  zIndex: 1,
}));

const NavContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  zIndex: 1,
}));



const StyledNavLink = styled(NavLink)(({ theme }) => ({
  textDecoration: "none",
  color: "#ffffff",
  fontWeight: 500,
  padding: theme.spacing(1.4),
  borderRadius: theme.custom.radii.md,
  transition: theme.custom.motion.medium,
  position: "relative",

  "&.active": {
    background: theme.custom.colors.glass,
    boxShadow: theme.custom.shadows.level1,
  },

  "&:hover": {
    background: theme.custom.colors.glass,
  }
}));

const Sidebar = ({ mobile = false }) => {
  return (
    <SidebarContainer mobile={mobile}>
      <GlowOverlay />

      <Logo variant="h6">HomeSphere</Logo>

      <NavContainer>
        <StyledNavLink to="/">Dashboard</StyledNavLink>
        <StyledNavLink to="/devices">Devices</StyledNavLink>
      </NavContainer>
    </SidebarContainer>
  );
};

export default Sidebar;
