import React, { createContext, useContext, useEffect, useState } from "react";
import { deviceSocket } from "../services/deviceSocket";

const DevicesContext = createContext(null);

export const DevicesProvider = ({ children }) => {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    deviceSocket.connect();
    const unsubscribe = deviceSocket.subscribe(setDevices);

    return () => {
      unsubscribe();
      deviceSocket.disconnect();
    };
  }, []);

  const toggleLight = (id) => {
    deviceSocket.updateDevice(id, (device) => {
      if (device.type !== "light") return device;

      return {
        ...device,
        metrics: {
          ...device.metrics,
          isOn: !device.metrics.isOn,
        },
      };
    });
  };

  const toggleLock = (id) => {
    deviceSocket.updateDevice(id, (device) => {
      if (device.type !== "lock") return device;

      return {
        ...device,
        metrics: {
          ...device.metrics,
          isLocked: !device.metrics.isLocked,
        },
      };
    });
  };

  return (
    <DevicesContext.Provider
      value={{
        devices,
        toggleLight,
        toggleLock,
      }}
    >
      {children}
    </DevicesContext.Provider>
  );
};


export const useDevices = () => { 
  const context = useContext(DevicesContext);
  if (!context) {
    throw new Error("useDevices must be used inside DevicesProvider");
  }
  return context;
};


