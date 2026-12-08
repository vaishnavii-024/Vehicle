import React from "react";
import { Box, Typography } from "@mui/material";
const Header = () => {
  return (
    <Box className="bg-blue-100 px-10 py-4">
      <Typography
        sx={{ fontWeight: "bold", fontSize: 24 }}
        className="text-blue-900"
      >
        Vehicle Management System
      </Typography>
    </Box>
  );
};

export default Header;
