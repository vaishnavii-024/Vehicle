import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import VehicleForm from "../components/VehicleForm";
import axios from "axios";
import { toast } from "react-toastify";
const Home = () => {
  const [vehicleData, setVehicleData] = useState({
    name: "",
    vehicleNumber: "",
    brand: "",
    model: "",
    price: "",
  });
  const [vehicleList,setVehicleList] = useState([])

  const onAddBtn = async () => {
    if (
      vehicleData.name == "" ||
      vehicleData.vehicleNumber == "" ||
      vehicleData.brand == "" ||
      vehicleData.model == "" ||
      vehicleData.price == ""
    ) {
      toast.error("Please fill all fields");
    } else {
      try {
        let apiResponse = await axios.post(
          "http://localhost:3000/vehicles",
          vehicleData,
        );
        if (apiResponse.status == 201) {
          toast.success("Vehicle created Successfully");
          console.log(apiResponse.data);

          setVehicleData({
            name: "",
            vehicleNumber: "",
            brand: "",
            model: "",
            price: "",
          });
        }
      } catch (error) {
        console.log(error);
        toast.error("Api call failed");
      }
    }
  };

    const getVehicleData = async () => {
    try {
      let apiResponse = await axios.get("http://localhost:3000/vehicles");
      setVehicleList(apiResponse.data);
    } catch (error) {
      console.log(error);
    }
  };
useEffect(()=>{
getVehicleData()
},[])
  return (
    <Box className="min-h-screen bg-blue-50 p-10 ">
      <Box className="max-w-6xl bg-blue-200 px-15 py-10 mx-auto rounded-2xl ">
        <Typography
          className=" text-center text-blue-900 "
          sx={{ fontWeight: "600", fontSize: 30 }}
        >
          Welcome to Vehicle Management{" "}
        </Typography>
      </Box>
      <VehicleForm
        vehicleData={vehicleData}
        setVehicleData={setVehicleData}
        onAddBtn={onAddBtn}
      />
      <vehicleList vehicleList={vehicleList} />
    </Box>
  );
};

export default Home;
