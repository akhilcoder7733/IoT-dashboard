export const tokens = {
  colors: {
    background: {
      primary: "#f6f4f2",
      secondary: "#efe9e6",
      elevated: "#ffffffdd",
    },
    accent: {
      yellow: "#ffb703",
      yellowSoft: "#ffd166",
      red: "#e63946",
      redSoft: "#ff6b6b",
    },
    text: {
      primary: "#2b2b2b",
      secondary: "#5f5f5f",
    }
  },

  spacing: 8,

  borderRadius: {
    sm: 18,
    md: 22,
    lg: 24,
  },

  motion: {
    fast: "0.2s ease",
    medium: "0.35s ease",
  }
};

export const getTokens = (mode) => {
  const isDark = mode === "dark";

  return {
    colors: {
      background: {
        primary: isDark ? "#1a0f12" : "#fff8e6",
        secondary: isDark ? "#211317" : "#fff1cc",
        elevated: isDark ? "#2a161b" : "#ffffffcc",
        glass: isDark
          ? "rgba(255, 60, 60, 0.08)"
          : "rgba(255, 200, 0, 0.08)",
      },

      accent: {
        primary: isDark ? "#ff3b3b" : "#ffb703",
        soft: isDark ? "#ff6b6b" : "#ffd166",
        glow: isDark
          ? "rgba(255, 59, 59, 0.35)"
          : "rgba(255, 183, 3, 0.35)",
      },

      text: {
        primary: isDark ? "#ffeaea" : "#2b2b2b",
        secondary: isDark ? "#ffb3b3" : "#6c5b3c",
      }
    },

    spacing: 8,

    borderRadius: {
      sm: 18,
      md: 22,
      lg: 26,
    },

    motion: {
      fast: "0.2s ease",
      medium: "0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    }
  };
};


