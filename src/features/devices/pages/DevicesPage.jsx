import React, { useMemo, useState } from "react";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useDevices } from "../context/DevicesContext";
import DeviceGrid from "../components/DeviceGrid";

const PageWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
}));

const Header = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: theme.spacing(2),
}));

const RoomChipsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.5),
  flexWrap: "wrap",
}));

const RoomChip = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  padding: "6px 16px",
  borderRadius: 30,
  fontSize: 13,
  cursor: "pointer",
  transition: theme.custom.motion.medium,
  background: active
    ? theme.custom.gradients.main
    : theme.custom.colors.glass,
  color: active
    ? "#fff"
    : theme.custom.colors.text.primary,
  boxShadow: active
    ? theme.custom.shadows.level1
    : "none",
}));

const DevicesPage = () => {
  const { devices } = useDevices();
  const [selectedRoom, setSelectedRoom] = useState("All");

  const rooms = useMemo(() => {
    const unique = new Set(devices.map((d) => d.room));
    return ["All", ...unique];
  }, [devices]);

  const filteredDevices = useMemo(() => {
    if (selectedRoom === "All") return devices;
    return devices.filter((d) => d.room === selectedRoom);
  }, [devices, selectedRoom]);

  return (
    <PageWrapper>
      <Header>
        <Typography variant="h6">
          Devices ({filteredDevices.length})
        </Typography>

        <RoomChipsContainer>
          {rooms.map((room) => (
            <RoomChip
              key={room}
              active={selectedRoom === room}
              onClick={() => setSelectedRoom(room)}
            >
              {room}
            </RoomChip>
          ))}
        </RoomChipsContainer>
      </Header>

      <DeviceGrid devices={filteredDevices} />
    </PageWrapper>
  );
};

export default DevicesPage;
