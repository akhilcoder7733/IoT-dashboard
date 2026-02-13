export const ROOMS = [
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Office",
  "Garage",
];

export const DEVICE_TYPES = {
  light: {
    label: "Smart Light",
    hasBattery: false,
    generateMetrics: () => ({
      isOn: Math.random() > 0.5,
      brightness: Math.floor(Math.random() * 100),
    }),
  },

  thermostat: {
    label: "Thermostat",
    hasBattery: false,
    generateMetrics: () => ({
      temperature: Math.floor(Math.random() * 10) + 20,
      humidity: Math.floor(Math.random() * 40) + 30,
    }),
  },

  camera: {
    label: "Security Camera",
    hasBattery: true,
    generateMetrics: () => ({
      isRecording: Math.random() > 0.5,
      storageUsed: Math.floor(Math.random() * 100),
    }),
  },

  lock: {
    label: "Smart Lock",
    hasBattery: true,
    generateMetrics: () => ({
      isLocked: Math.random() > 0.5,
      autoLockEnabled: Math.random() > 0.5,
    }),
  },
};
