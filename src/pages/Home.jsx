import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import VehicleForm from "../components/VehicleForm";
import VehicleList from "../components/VehicleList";
import axios from "axios";
import { toast } from "react-toastify";
const Home = () => {
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [vehicleData, setVehicleData] = useState({
    name: "",
    vehicleNumber: "",
    brand: "",
    model: "",
    price: "",
  });
  const [vehicleList, setVehicleList] = useState([]);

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
          "https://vehiclebe-6uyb.onrender.com/vehicles",
          vehicleData,
        );
        if (apiResponse.status == 201) {
          toast.success("Vehicle created Successfully");
          console.log(apiResponse.data);
          getVehicleData();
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
      let apiResponse = await axios.get(
        "https://vehiclebe-6uyb.onrender.com/vehicles",
      );
      setVehicleList(apiResponse.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (data) => {
    setVehicleData({
      name: data.name,
      vehicleNumber: data.vehicleNumber,
      brand: data.brand,
      model: data.model,
      price: data.price,
    });
    setEditId(data.id);
  };

  const editBtnClick = async () => {
    try {
      let apiResponse = await axios.put(
        `https://vehiclebe-6uyb.onrender.com/vehicles/${editId}`,
        vehicleData,
      );
      if (apiResponse.status == 200) {
        toast.success("Updated Successfully");
        setVehicleData({
          name: "",
          vehicleNumber: "",
          brand: "",
          model: "",
          price: "",
        });
        setEditId(null);
        getVehicleData();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update");
    }
  };

  const deleteVehicle = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://vehiclebe-6uyb.onrender.com/vehicles/${id}`,
      );
      if (apiResponse.status == 200) {
        toast.success("Deleted Successfully");
        getVehicleData();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete");
    }
  };
  useEffect(() => {
    getVehicleData();
  }, []);

  const filteredData = vehicleList.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <Box className="min-h-screen bg-blue-50 p-10 ">
      <Box className="max-w-6xl bg-blue-200 px-15 py-30 mx-auto rounded-2xl ">
        <Typography
          className=" text-center text-blue-900 "
          sx={{ fontWeight: "600", fontSize: 30 }}
        >
          Welcome to Vehicle Management
        </Typography>
      </Box>
      <VehicleForm
        vehicleData={vehicleData}
        setVehicleData={setVehicleData}
        onAddBtn={onAddBtn}
        editBtnClick={editBtnClick}
        editId={editId}
      />
      <VehicleList
        vehicleList={filteredData}
        setVehicleList={setVehicleList}
        search={search}
        setSearch={setSearch}
        handleEdit={handleEdit}
        deleteVehicle={deleteVehicle}
      />
    </Box>
  );
};

export default Home;
