import { faker } from "@faker-js/faker";
import { DEVICE_TYPES, ROOMS } from "./deviceRegistry";

const getRandomRoom = () =>
  ROOMS[Math.floor(Math.random() * ROOMS.length)];

export const createDevice = (type) => {
  const config = DEVICE_TYPES[type];

  if (!config) {
    throw new Error(`Unknown device type: ${type}`);
  }

  return {
    id: faker.string.uuid(),
    name: `${config.label} ${faker.number.int({ min: 1, max: 20 })}`,
    type,
    room: getRandomRoom(),
    isOnline: Math.random() > 0.2,
    batteryLevel: config.hasBattery
      ? faker.number.int({ min: 10, max: 100 })
      : null,
    signalStrength: faker.number.int({ min: 1, max: 5 }),
    metrics: config.generateMetrics(),
    createdAt: new Date(),
  };
};
