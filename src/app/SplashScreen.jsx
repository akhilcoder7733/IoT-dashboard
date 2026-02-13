import React from "react";
import { styled } from "@mui/system";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";

/* =========================
   Background Container
========================= */

const SplashContainer = styled(motion.div)(({ theme }) => ({
  position: "fixed",
  inset: 0,
  zIndex: 9999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",

  /* Layered gradient background */
  background: `
    radial-gradient(circle at 30% 30%, rgba(255, 180, 0, 0.25), transparent 50%),
    radial-gradient(circle at 70% 70%, rgba(255, 60, 60, 0.25), transparent 50%),
    ${theme.custom.gradients.main}
  `,
}));

/* =========================
   Floating Glow Orbs
========================= */

const GlowOrb = styled(motion.div)(({ theme }) => ({
  position: "absolute",
  width: 300,
  height: 300,
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(255,140,0,0.4), transparent 70%)",
  filter: "blur(80px)",
  opacity: 0.6,

  [theme.breakpoints.down("sm")]: {
    width: 200,
    height: 200,
  },
}));

/* =========================
   Content Wrapper
========================= */

const ContentWrapper = styled(motion.div)(({ theme }) => ({
  position: "relative",
  textAlign: "center",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  alignItems: "center",
}));

/* =========================
   Logo Circle
========================= */

const LogoCircle = styled(motion.div)(({ theme }) => ({
  width: 130,
  height: 130,
  borderRadius: "50%",
  background: `
    linear-gradient(145deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))
  `,
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  border: "1px solid rgba(255,255,255,0.15)",

  /* Soft layered glow */
  boxShadow: `
    0 0 40px rgba(255, 150, 0, 0.4),
    0 20px 60px rgba(0,0,0,0.35),
    inset 0 0 25px rgba(255,255,255,0.08)
  `,

  [theme.breakpoints.down("sm")]: {
    width: 95,
    height: 95,
  },
}));

/* =========================
   Typography
========================= */

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  letterSpacing: 1.5,

  /* Gradient text */
  background: "linear-gradient(90deg, #FFD54F, #FF7043)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  opacity: 0.8,
  letterSpacing: 0.8,
}));

/* =========================
   Motion Variants
========================= */

const subtitleVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.6, duration: 0.6 }
  }
};

const SplashScreen = () => {
  return (
    <SplashContainer
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Ambient floating glow */}
      <GlowOrb
        style={{ top: "10%", left: "15%" }}
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <GlowOrb
        style={{ bottom: "10%", right: "15%" }}
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <ContentWrapper
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          transition: { duration: 0.8, ease: "easeOut" }
        }}
      >
        <LogoCircle
          animate={{
            y: [0, -8, 0],
            rotate: [0, 360]
          }}
          transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8, repeat: Infinity, ease: "linear" }
          }}
        >
          <Typography variant="h5" fontWeight={700}>
            HS
          </Typography>
        </LogoCircle>

        <Title variant="h4">HomeSphere</Title>

        <motion.div variants={subtitleVariants} initial="hidden" animate="visible">
          <Subtitle variant="body2">
            Smart Living. Simplified.
          </Subtitle>
        </motion.div>
      </ContentWrapper>
    </SplashContainer>
  );
};

export default SplashScreen;
