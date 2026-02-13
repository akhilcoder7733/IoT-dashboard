import { GlobalStyles as MUIGlobalStyles } from "@mui/material";

const GlobalStyles = () => (
  <MUIGlobalStyles
    styles={(theme) => ({
      body: {
        margin: 0,
        background: theme.custom.colors.background.primary,
        fontFamily: theme.typography.fontFamily,
        WebkitFontSmoothing: "antialiased",
      },
      "*": {
        boxSizing: "border-box",
      },
    })}
  />
);

export default GlobalStyles;
