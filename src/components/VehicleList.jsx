import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
} from "@mui/material";

const StudentList = ({
  vehicleList,
  search,
  setSearch,
  handleEdit,
  deleteVehicle,
}) => {
  return (
    <Box className="mt-10">
      <Typography
        variant="h5"
        fontWeight={600}
        color="#39265F"
        className="text-center mb-5"
      >
        Vehicle List
      </Typography>

      <Box className="mb-6">
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          label="Search Vehicle"
          placeholder="Search by vehicle name"
          fullWidth
        />
      </Box>

      <Box className="grid sm:grid-cols-1 md:grid-cols-3 gap-5">
        {vehicleList.map((vehicle) => (
          <Card key={vehicle.id} sx={{ borderRadius: 3, boxShadow: 1 }}>
            <CardContent className="text-center">
              <Typography
                variant="h6"
                sx={{ color: "#6C4AB6", fontWeight: 600 }}
              >
                {vehicle.name}
              </Typography>

              <Typography className="mt-2 text-gray-600">
                {vehicle.vehicleNumber}
              </Typography>

              <Typography className="mt-2 text-gray-500">
                {vehicle.brand}
              </Typography>

              <Typography className="mt-2 text-gray-500">
                {vehicle.model}
              </Typography>
              <Typography className="mt-2 text-gray-500">
                {vehicle.price}
              </Typography>

              <Box className="flex justify-center gap-4 mt-4">
                <Button
                  onClick={() => handleEdit(vehicle)}
                  variant="outlined"
                  sx={{
                    color: "#6C4AB6",
                    borderColor: "#6C4AB6",
                    "&:hover": {
                      backgroundColor: "#EEE8FA",
                      borderColor: "#50348F",
                    },
                  }}
                >
                  Edit
                </Button>

                <Button
                  onClick={() => deleteVehicle(vehicle.id)}
                  variant="outlined"
                  color="error"
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default StudentList;
