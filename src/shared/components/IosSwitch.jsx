import React from "react";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";

const SwitchWrapper = styled(Box)(({ theme, active }) => ({
  width: 50,
  height: 28,
  borderRadius: 30,
  background: active
    ? theme.custom.gradients.main
    : theme.custom.colors.glass,
  display: "flex",
  alignItems: "center",
  padding: 3,
  cursor: "pointer",
  transition: theme.custom.motion.medium,
  boxShadow: active ? theme.custom.gradients.glow : "none",
}));

const Knob = styled(Box)(({ theme, active }) => ({
  width: 22,
  height: 22,
  borderRadius: "50%",
  background: "#fff",
  transform: active ? "translateX(22px)" : "translateX(0px)",
  transition: theme.custom.motion.medium,
}));

const IosSwitch = ({ active, onToggle }) => {
  return (
    <SwitchWrapper active={active} onClick={onToggle}>
      <Knob active={active} />
    </SwitchWrapper>
  );
};

export default IosSwitch;
