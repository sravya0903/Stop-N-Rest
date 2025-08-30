import React, { useState } from "react";
import { Container, Box } from "@mui/material";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import {
 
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


import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt, FaUserFriends } from "react-icons/fa";

import ImageSlider from "../components/ImageSlider";
import TopDestinations from "../components/TopDestinations";

import "./Home.css";
import axios from "axios";
import ChatBot from "../components/FAQBot";


const Home = () => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [location, setLocation] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [suggestions, setSuggestions] = useState([]);
 
  const navigate = useNavigate();
  const locations = ["Bengaluru", "Mysore", "Coorg", "Hyderabad"];
 
  const handleLocationChange = (e) => {
    const input = e.target.value;
    setLocation(input);
    if (input.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = locations.filter((loc) =>
        loc.toLowerCase().startsWith(input.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };
 
  const handleSelectSuggestion = (loc) => {
    setLocation(loc);
    setSuggestions([]);
  };
 
  const handleTravellerClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
 
  const handleTravellerClose = () => {
    setAnchorEl(null);
  };
 
  const open = Boolean(anchorEl);
  const id = open ? "traveller-popover" : undefined;
 
  const handleTravellerChange = (type, operation) => {
    if (type === "adults") {
      setAdults((prev) => Math.max(1, prev + (operation === "inc" ? 1 : -1)));
    } else if (type === "children") {
      setChildren((prev) => Math.max(0, prev + (operation === "inc" ? 1 : -1)));
    } else if (type === "rooms") {
      setRooms((prev) => Math.max(1, prev + (operation === "inc" ? 1 : -1)));
    }
  };
 
  const handleSearch = async () => {
    try {
      const res = await axios.get(`http://localhost:8082/hotels/search?city=${location}`);
      const hotels = res.data;

      if (!hotels || hotels.length === 0) {
        alert("No hotels found at this location.");
        return;
      }

      navigate("/hotellisting", { state: { hotels, location } });
    } catch (err) {
      console.error("Error fetching hotels", err);
      alert("Failed to fetch hotels");
    }
  };

  return (
<>
<Navbar/>
<Box sx={{ textAlign: "center", mt: 4 }}>
<Typography variant="h4" gutterBottom>
          Find the best place to <strong>Stop N Rest</strong>
</Typography>
</Box>

 
      <Box
        sx={{
          mt: 4,
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
          p: 3,
          borderRadius: 4,
          maxWidth: "1100px",
          mx: "auto",
          backgroundColor: "#fff",
          boxShadow: "0px 8px 25px rgba(0, 0, 0, 0.15)",
          border: "1px solid #e0e0e0",
        }}
>
        {/* Location */}
<Box sx={{ position: "relative", width: 250 }}>
<TextField
            fullWidth
            label="Where are you going?"
            variant="outlined"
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
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
              },
              "& .Mui-focused fieldset": {
                borderColor: "#1a237e",
              },
            }}
          />
          {suggestions.length > 0 && (
<Box
              sx={{
                position: "absolute",
                top: "60px",
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "8px",
                width: "100%",
                zIndex: 10,
              }}
>
              {suggestions.map((loc) => (
<Box
                  key={loc}
                  onClick={() => handleSelectSuggestion(loc)}
                  sx={{
                    p: 1,
                    cursor: "pointer",
                    "&:hover": { backgroundColor: "#1a237e" },
                  }}
>
                  {loc}
</Box>
              ))}
</Box>
          )}
</Box>
 
        {/* Date Pickers */}
<LocalizationProvider dateAdapter={AdapterDayjs}>
<DatePicker
            label="From Date"
            value={fromDate}
            onChange={(newValue) => setFromDate(newValue)}
            disablePast
            slotProps={{
              textField: {
                sx: {
                  width: 200,
                  borderRadius: "12px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                  "& .Mui-focused fieldset": {
                    borderColor: "#1a237e",
                  },
                },
              },
            }}
          />
<DatePicker
            label="To Date"
            value={toDate}
            onChange={(newValue) => setToDate(newValue)}
            disablePast
            minDate={fromDate}
            slotProps={{
              textField: {
                sx: {
                  width: 200,
                  borderRadius: "12px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                  "& .Mui-focused fieldset": {
                    borderColor: "#1a237e",
                  },
                },
              },
            }}
          />
</LocalizationProvider>
 
        {/* Travellers */}
<TextField
          label="Travellers & Rooms"
          value={`${adults + children} travellers, ${rooms} room${rooms > 1 ? "s" : ""}`}
          onClick={handleTravellerClick}
          sx={{
            width: 220,
            borderRadius: "12px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
            },
            "& .Mui-focused fieldset": {
              borderColor: "#1a237e",
            },
          }}
          readOnly
        />
<Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleTravellerClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
>
<Box sx={{ p: 2, width: 220 }}>
            {["adults", "children", "rooms"].map((type) => (
<Box
                key={type}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
>
<Typography textTransform="capitalize">{type}</Typography>
<Box>
<Button
                    onClick={() => handleTravellerChange(type, "dec")}
                    sx={{ minWidth: "30px", color: "#1a237e" }}
>
                    -
</Button>
<Typography display="inline" sx={{ mx: 1 }}>
                    {type === "adults"
                      ? adults
                      : type === "children"
                      ? children
                      : rooms}
</Typography>
<Button
                    onClick={() => handleTravellerChange(type, "inc")}
                    sx={{ minWidth: "30px", color: "#1a237e" }}
>
                    +
</Button>
</Box>
</Box>
            ))}
</Box>
</Popover>
 
        {/* Search Button */}
<Button
          variant="contained"
          sx={{
            px: 4,
            py: 1.5,
            fontSize: "16px",
            borderRadius: "12px",
            backgroundColor: "#1a237e",
            "&:hover": {
              backgroundColor: "#1a237e",
            },
          }}
          onClick={handleSearch}
>
          Search
</Button>
</Box>

 
      <ImageSlider />
<TopDestinations />
<ChatBot/>
<Footer/>
</>
  );
}
export default Home;