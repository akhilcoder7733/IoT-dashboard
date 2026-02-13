import { createTheme } from "@mui/material/styles";
import { getTokens } from "./tokens";
import { gradients } from "./gradients";
import { getShadows } from "./shadows";


export const createAppTheme = (mode) => {
  const tokens = getTokens(mode);
  const grad = gradients(mode);
  const shadows = getShadows(mode);

  return createTheme({
    spacing: tokens.spacing,
    shape: {
      borderRadius: tokens.borderRadius.md,
    },
    typography: {
      fontFamily: "'Inter', sans-serif",
    },
    custom: {
      colors: tokens.colors,
      gradients: grad,
      shadows,          // ✅ RESTORED
      radii: tokens.borderRadius,
      motion: tokens.motion,
    }
  });
};
