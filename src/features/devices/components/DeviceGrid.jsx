import React from "react";
import { styled } from "@mui/system";
import DeviceCard from "./DeviceCard";
import { motion } from "framer-motion";


const MotionGrid = styled(motion.div)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    gap: theme.spacing(2),
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(1.5),
  }
}));



const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};


const DeviceGrid = ({ devices }) => {
  return (
    <MotionGrid
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {devices.map((device) => (
        <DeviceCard key={device.id} device={device} />
      ))}
    </MotionGrid>
  );
};


export default DeviceGrid;
