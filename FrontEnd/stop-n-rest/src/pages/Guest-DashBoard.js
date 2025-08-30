import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  Popover,
  Typography,
  InputAdornment,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { FaMapMarkerAlt } from "react-icons/fa";
import dayjs from "dayjs";

import GuestAppBar from "../components/GuestAppBar";
import ImageSlider from "../components/ImageSlider";
import TopDestinations from "../components/TopDestinations";
import GuestFooter from "../components/GuestFooter";

function GuestDashboard() {
  
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [location, setLocation] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  
  const [anchorEl, setAnchorEl] = useState(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const navigate  = useNavigate();
  const locations = ["Bengaluru", "Mysore", "Coorg", "Hyderabad"];

  
  const handleLocationChange = (e) => {
    const input = e.target.value;
    setLocation(input);
    setSuggestions(
      input
        ? locations.filter((loc) =>
            loc.toLowerCase().startsWith(input.toLowerCase())
          )
        : []
    );
  };

  const handleSelectSuggestion  = (loc) => { setLocation(loc); setSuggestions([]); };
  const handleTravellerClick    = (e)   => setAnchorEl(e.currentTarget);
  const handleTravellerClose    = ()    => setAnchorEl(null);
  const open                    = Boolean(anchorEl);
  const id                      = open ? "traveller-popover" : undefined;

  const handleTravellerChange = (type, op) => {
    const fn = op === "inc" ? 1 : -1;
    if (type === "adults")   setAdults  ((p) => Math.max(1, p + fn));
    if (type === "children") setChildren((p) => Math.max(0, p + fn));
    if (type === "rooms")    setRooms   ((p) => Math.max(1, p + fn));
  };

  
  const handleSearch = async () => {
    try {
      const res    = await axios.get(`http://localhost:8082/hotels/search?city=${location}`);
      const hotels = res.data;
      if (!hotels?.length) { alert("No hotels found at this location."); return; }

      
      const checkIn  = fromDate ? dayjs(fromDate).format("YYYY-MM-DD") : null;
      const checkOut = toDate   ? dayjs(toDate).format("YYYY-MM-DD")   : null;

      navigate("/hotellisting", {
        state: { hotels, location, checkIn, checkOut }
      });
    } catch (err) {
      console.error("Error fetching hotels", err);
      alert("Failed to fetch hotels");
    }
  };

 
  return (
    <>
      <GuestAppBar />

      <Box textAlign="center" mt={4}>
        <Typography variant="h4" gutterBottom>
          Find the best place to <strong>Stop N Rest</strong>
        </Typography>
      </Box>

      <Box
        mt={4}
        display="flex"
        flexWrap="wrap"
        gap={2}
        justifyContent="center"
        p={3}
        borderRadius={4}
        maxWidth="1100px"
        mx="auto"
        bgcolor="#fff"
        boxShadow="0px 8px 25px rgba(0,0,0,0.15)"
        border="1px solid #e0e0e0"
      >
        {/* Location field */}
        <Box position="relative" width={250}>
          <TextField
            fullWidth
            label="Where are you going?"
            value={location}
            onChange={handleLocationChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaMapMarkerAlt color="#1a237e" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
              "& .Mui-focused fieldset": { borderColor: "#1a237e" },
            }}
          />
          {suggestions.length > 0 && (
            <Box
              position="absolute"
              top="60px"
              bgcolor="#fff"
              border="1px solid #ccc"
              borderRadius={1}
              width="100%"
              zIndex={10}
            >
              {suggestions.map((loc) => (
                <Box
                  key={loc}
                  p={1}
                  sx={{ cursor: "pointer", "&:hover": { bgcolor: "#1a237e", color: "#fff" } }}
                  onClick={() => handleSelectSuggestion(loc)}
                >
                  {loc}
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Date pickers */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="From Date"
            value={fromDate}
            onChange={setFromDate}
            disablePast
            slotProps={{
              textField: {
                sx: { width: 200, "& .MuiOutlinedInput-root": { borderRadius: 2 } },
              },
            }}
          />
          <DatePicker
            label="To Date"
            value={toDate}
            onChange={setToDate}
            disablePast
            minDate={fromDate}
            slotProps={{
              textField: {
                sx: { width: 200, "& .MuiOutlinedInput-root": { borderRadius: 2 } },
              },
            }}
          />
        </LocalizationProvider>

        {/* Travellers */}
        <TextField
          label="Travellers & Rooms"
          value={`${adults + children} travellers, ${rooms} room${rooms > 1 ? "s" : ""}`}
          onClick={handleTravellerClick}
          readOnly
          sx={{ width: 220, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
        />
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleTravellerClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Box p={2} width={220}>
            {["adults", "children", "rooms"].map((type) => (
              <Box key={type} display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography textTransform="capitalize">{type}</Typography>
                <Box>
                  <Button onClick={() => handleTravellerChange(type, "dec")} sx={{ minWidth: 30 }}>-</Button>
                  <Typography display="inline" mx={1}>
                    {type === "adults" ? adults : type === "children" ? children : rooms}
                  </Typography>
                  <Button onClick={() => handleTravellerChange(type, "inc")} sx={{ minWidth: 30 }}>+</Button>
                </Box>
              </Box>
            ))}
          </Box>
        </Popover>

        {/* Search button */}
        <Button
          variant="contained"
          onClick={handleSearch}
          sx={{
            px: 4, py: 1.5, borderRadius: 2, bgcolor: "#1a237e",
            "&:hover": { bgcolor: "#1a237e" },
          }}
        >
          Search
        </Button>
      </Box>

      <ImageSlider />
      <TopDestinations />
      <GuestFooter />
    </>
  );
}

export default GuestDashboard;
