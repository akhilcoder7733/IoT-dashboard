export const gradients = (mode) => {
  const isDark = mode === "dark";

  return {
    main: isDark
      ? "linear-gradient(135deg, #ff3b3b 0%, #7a0000 100%)"
      : "linear-gradient(135deg, #ffb703 0%, #ff6b00 100%)",

    surface: isDark
      ? "linear-gradient(145deg, #2a161b, #1a0f12)"
      : "linear-gradient(145deg, #ffffffcc, #fff3d6)",

    glow: isDark
      ? "0 0 30px rgba(255,59,59,0.25)"
      : "0 0 30px rgba(255,183,3,0.25)"
  };
};
