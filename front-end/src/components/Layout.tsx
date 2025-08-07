import Sidebar from "./Sidebar";
import { Outlet } from "react-router";
import { Box, Toolbar } from "@mui/material";

export default function LayOut(): JSX.Element {
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
    </>
  );
}
