import { generateDevices } from "../engine/generateDevices";
import { DEVICE_TYPES } from "../engine/deviceRegistry";

class DeviceSocket {
  constructor() {
    this.devices = generateDevices(12);
    this.subscribers = [];
    this.interval = null;
  }

  connect() {
    if (this.interval) return;

    this.interval = setInterval(() => {
      this.simulateUpdate();
    }, 2500);
  }

  disconnect() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  updateDevice(id, updater) {
  const index = this.devices.findIndex((d) => d.id === id);
  if (index === -1) return;

  const updated = updater({ ...this.devices[index] });
  this.devices[index] = updated;

  this.notify();
}


  subscribe(callback) {
    this.subscribers.push(callback);
    callback(this.devices); // initial push

    return () => {
      this.subscribers = this.subscribers.filter(
        (sub) => sub !== callback
      );
    };
  }

  notify() {
    this.subscribers.forEach((cb) => cb([...this.devices]));
  }

  simulateUpdate() {
    const randomIndex = Math.floor(
      Math.random() * this.devices.length
    );

    const device = this.devices[randomIndex];
    const typeConfig = DEVICE_TYPES[device.type];

    // Random online toggle
    if (Math.random() > 0.8) {
      device.isOnline = !device.isOnline;
    }

    // Update metrics
    device.metrics = typeConfig.generateMetrics();

    // Update battery if exists
    if (device.batteryLevel !== null) {
      device.batteryLevel = Math.max(
        0,
        device.batteryLevel - Math.floor(Math.random() * 3)
      );
    }

    this.notify();
  }
}

export const deviceSocket = new DeviceSocket();
