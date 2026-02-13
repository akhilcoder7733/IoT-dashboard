import React from "react";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useDevices } from "../context/DevicesContext";
import IosSwitch from "../../../shared/components/IosSwitch";




const MotionCard = styled(motion.div)(({ theme }) => ({
  background: theme.custom.colors.background.elevated,
  borderRadius: theme.custom.radii.lg,
  boxShadow: theme.custom.shadows.level2,
  padding: theme.spacing(3),
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  transition: theme.custom.motion.medium,

  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.custom.shadows.level3,
  },

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  }
}));

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};


const Header = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

const DeviceName = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: theme.custom.colors.text.primary,
}));

const StatusBadge = styled(Box)(({ theme, online }) => ({
  padding: "6px 12px",
  borderRadius: theme.custom.radii.sm,
  fontSize: 12,
  fontWeight: 500,
  background: online
    ? "rgba(255, 183, 3, 0.15)"
    : "rgba(230, 57, 70, 0.15)",
  color: online
    ? theme.custom.colors.accent.yellow
    : theme.custom.colors.accent.red,
}));



// const MetricRow = styled(Box)(({ theme }) => ({
//   display: "flex",
//   justifyContent: "space-between",
//   fontSize: 14,
//   color: theme.custom.colors.text.secondary,
// }));

const Footer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: theme.spacing(1),
  fontSize: 13,
  color: theme.custom.colors.text.secondary,
}));
const MotionMetric = styled(motion.div)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  fontSize: 14,
  color: theme.custom.colors.text.secondary,
}));

const renderMetrics = (device) => {
  const { metrics } = device;
  

  switch (device.type) {
    case "light":
      return (
        <>
          <MotionMetric layout>
            <span>Brightness</span>
            <span>{metrics.brightness}%</span>
          </MotionMetric>
          <MotionMetric layout>
            <span>State</span>
            <span>{metrics.isOn ? "On" : "Off"}</span>
          </MotionMetric>
        </>
      );

    case "thermostat":
      return (
        <>
          <MotionMetric layout>
            <span>Temp</span>
            <span>{metrics.temperature}°C</span>
          </MotionMetric>
          <MotionMetric layout>
            <span>Humidity</span>
            <span>{metrics.humidity}%</span>
          </MotionMetric>
        </>
      );

    case "camera":
      return (
        <>
          <MotionMetric layout>
            <span>Recording</span>
            <span>{metrics.isRecording ? "Yes" : "No"}</span>
          </MotionMetric>
          <MotionMetric layout>
            <span>Storage</span>
            <span>{metrics.storageUsed}%</span>
          </MotionMetric>
        </>
      );

    case "lock":
      return (
        <>
          <MotionMetric layout>
            <span>Status</span>
            <span>{metrics.isLocked ? "Locked" : "Unlocked"}</span>
          </MotionMetric>
          <MotionMetric layout>
            <span>Auto Lock</span>
            <span>{metrics.autoLockEnabled ? "Enabled" : "Disabled"}</span>
          </MotionMetric>
        </>
      );

    default:
      return null;
  }
};

const DeviceCard = ({ device }) => {
    const { toggleLight, toggleLock } = useDevices();

  return (
    <MotionCard variants={cardVariants}
  layout>
      <Header>
        <DeviceName variant="body1">{device.name}</DeviceName>
        <StatusBadge online={device.isOnline}>
          {device.isOnline ? "Online" : "Offline"}
        </StatusBadge>
      </Header>
   {device.type === "lock" && (
  <IosSwitch
    active={device.metrics.isLocked}
    onToggle={() => toggleLock(device.id)}
  />
)}

{device.type === "light" && (
  <IosSwitch
    active={device.metrics.isOn}
    onToggle={() => toggleLight(device.id)}
  />
)}



      {renderMetrics(device)}

      <Footer>
        <span>{device.room}</span>
        <span>
          Signal: {device.signalStrength}/5
          {device.batteryLevel !== null &&
            ` • Battery: ${device.batteryLevel}%`}
        </span>
      </Footer>
    </MotionCard>
  );
};

export default DeviceCard;
