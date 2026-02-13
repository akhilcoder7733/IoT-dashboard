import { createDevice } from "./deviceFactory";

const DEVICE_TYPE_LIST = ["light", "thermostat", "camera", "lock"];

export const generateDevices = (count = 12) => {
  return Array.from({ length: count }).map(() => {
    const randomType =
      DEVICE_TYPE_LIST[
        Math.floor(Math.random() * DEVICE_TYPE_LIST.length)
      ];

    return createDevice(randomType);
  });
};
