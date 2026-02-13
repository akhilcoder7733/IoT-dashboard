import React from "react";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useThemeMode } from "../../app/ThemeModeProvider";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const NavbarContainer = styled(Box)(({ theme }) => ({
  height: 72,
  borderRadius: theme.custom.radii.lg,
  background: theme.custom.colors.background.elevated,
  boxShadow: theme.custom.shadows.level1,
  padding: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backdropFilter: "blur(14px)",

  [theme.breakpoints.down("sm")]: {
    height: 64,
    padding: theme.spacing(1.5),
    borderRadius: theme.custom.radii.md,
  },
}));

const LeftSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const RightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const MenuButton = styled(Box)(({ theme }) => ({
  cursor: "pointer",
  width: 40,
  height: 40,
  borderRadius: "50%",
  background: theme.custom.colors.glass,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: theme.custom.motion.medium,

  "&:hover": {
    boxShadow: theme.custom.shadows.level1,
  },

  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

const ModeToggle = styled(Box)(({ theme }) => ({
  width: 40,
  height: 40,
  borderRadius: "50%",
  background: theme.custom.gradients.main,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  color: "#fff",
  transition: theme.custom.motion.medium,
  boxShadow: theme.custom.shadows.level1,

  "&:hover": {
    transform: "scale(1.05)",
  },
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  letterSpacing: 0.5,
  color: theme.custom.colors.text.primary,

  [theme.breakpoints.down("sm")]: {
    fontSize: 16,
  },
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  color: theme.custom.colors.text.secondary,

  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const Navbar = ({ onMenuClick }) => {
  const { toggleMode, mode } = useThemeMode();

  return (
    <NavbarContainer>
      <LeftSection>
        <MenuButton onClick={onMenuClick}>
          <MenuIcon />
        </MenuButton>

        <Title variant="h6">HomeSphere</Title>
      </LeftSection>

      <RightSection>
        <Subtitle variant="body2">
          Smart Home Status
        </Subtitle>

        <ModeToggle onClick={toggleMode}>
          {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
        </ModeToggle>
      </RightSection>
    </NavbarContainer>
  );
};

export default Navbar;
