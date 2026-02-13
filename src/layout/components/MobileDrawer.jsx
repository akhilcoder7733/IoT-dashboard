import React from "react";
import { styled } from "@mui/system";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";

const Overlay = styled(motion.div)(({ theme }) => ({
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  zIndex: 2000,
}));

const DrawerContainer = styled(motion.div)(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: 260,
  height: "100vh",
  zIndex: 2100,
  background: theme.custom.gradients.main,
  boxShadow: theme.custom.shadows.level3,
}));

const MobileDrawer = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <Overlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <DrawerContainer
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.3 }}
          >
           <Sidebar mobile />

          </DrawerContainer>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileDrawer;
