import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import { useDevices } from "../features/devices/context/DevicesContext";
import DeviceGrid from "../features/devices/components/DeviceGrid";
import DevicesPage from "../features/devices/pages/DevicesPage";



const Dashboard = () => {
 const { devices } = useDevices();

  return <DeviceGrid devices={devices} />;
};


const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/devices" element={<DevicesPage />} />

      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
