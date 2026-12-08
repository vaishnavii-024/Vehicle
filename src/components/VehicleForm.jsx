import React from "react";
import { Box, TextField, Button } from "@mui/material";
const VehicleForm = ({
  vehicleData,
  setVehicleData,
  onAddBtn,
  editBtnClick,
  editId,
}) => {
  return (
    <Box>
      <Box className="bg-white p-6 rounded-xl shadow-sm mt-8">
        <h2 className="text-xl font-bold text-blue-900 mb-6">
          Add New Vehicle
        </h2>

        <Box className="grid sm:grid-cols-1 md:grid-cols-2 gap-5">
          <TextField
            value={vehicleData.name}
            onChange={(e) =>
              setVehicleData({ ...vehicleData, name: e.target.value })
            }
            label="Vehicle Name"
            placeholder="Enter Vehicle Name"
            fullWidth
          />

          <TextField
            value={vehicleData.vehicleNumber}
            onChange={(e) =>
              setVehicleData({ ...vehicleData, vehicleNumber: e.target.value })
            }
            label="Vehicle Number"
            placeholder="Enter the Vehicle Number"
            fullWidth
          />

          <TextField
            value={vehicleData.brand}
            onChange={(e) =>
              setVehicleData({ ...vehicleData, brand: e.target.value })
            }
            label="Brand"
            placeholder="Enter the Brand "
            fullWidth
          />

          <TextField
            value={vehicleData.model}
            onChange={(e) =>
              setVehicleData({ ...vehicleData, model: e.target.value })
            }
            label="Model"
            placeholder="Enter the Model "
            fullWidth
          />

          <TextField
            value={vehicleData.price}
            onChange={(e) =>
              setVehicleData({ ...vehicleData, price: e.target.value })
            }
            label="Price"
            placeholder="Enter the Price"
            fullWidth
          />
        </Box>

        <Box className="flex justify-center">
          <Button
            onClick={editId ? editBtnClick : onAddBtn}
            variant="contained"
            sx={{
              backgroundColor: "darkblue",
              marginTop: 3,
              px: 5,
              py: 1,
            }}
          >
            {editId ? "Edit Vehicle" : "Add Vehicle"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default VehicleForm;
