export const getShadows = (mode) => {
  const isDark = mode === "dark";

  return {
    level1: isDark
      ? "0px 4px 12px rgba(255, 0, 0, 0.08)"
      : "0px 4px 12px rgba(255, 183, 3, 0.08)",

    level2: isDark
      ? "0px 10px 28px rgba(255, 0, 0, 0.12)"
      : "0px 10px 28px rgba(255, 183, 3, 0.12)",

    level3: isDark
      ? "0px 16px 48px rgba(255, 0, 0, 0.18)"
      : "0px 16px 48px rgba(255, 183, 3, 0.18)",
  };
};
