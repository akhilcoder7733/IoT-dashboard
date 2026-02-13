export const normalizeDevice = (device) => {
  return {
    ...device,
    isOnline: Boolean(device.isOnline),
    signalStrength: Math.min(Math.max(device.signalStrength, 1), 5),
  };
};
