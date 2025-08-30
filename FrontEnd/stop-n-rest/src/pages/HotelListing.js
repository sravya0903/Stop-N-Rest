import React, { useCallback, useEffect, useState } from "react";
import { useLocation as useRouterLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";

import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Popover,
  Slider,
  Snackbar,
  Alert,
  TextField,
  Typography,
} from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { FaChevronDown, FaChevronUp, FaMapMarkerAlt } from "react-icons/fa";

import GuestAppBar from "../components/GuestAppBar";
import NavBar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import "./HotelListing.css";



const trendingCities = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Mumbai",
  "Delhi",
  "Kolkata",
];

const HotelListing = () => {
  
  const routerLocation = useRouterLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [snackOpen, setSnackOpen] = useState(false);
  const [searchLocation, setSearchLocation] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [anchorEl, setAnchorEl] = useState(null);
  const openTraveller = Boolean(anchorEl);

  
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [maxPrice, setMaxPrice] = useState("");
  const [expandedHotelId, setExpandedHotelId] = useState(null);
  const [roomsByHotel, setRoomsByHotel] = useState({});
  const [loadingRooms, setLoadingRooms] = useState(false);

  
  const [favIds, setFavIds] = useState([]);

                                              
  useEffect(() => {
    if (routerLocation.state?.hotels) {
      const withRating = routerLocation.state.hotels.map((h) => ({
        ...h,
        rating: (Math.random() * 1 + 4).toFixed(1),
      }));
      setHotels(withRating);
      setFilteredHotels(withRating);
      setSearchLocation(routerLocation.state.location || "");
      setFromDate(
        routerLocation.state.checkIn ? dayjs(routerLocation.state.checkIn) : null
      );
      setToDate(
        routerLocation.state.checkOut
          ? dayjs(routerLocation.state.checkOut)
          : null
      );
    }
  }, [routerLocation.state]);

  
  useEffect(() => {
    if (!user) {
      setFavIds([]);
      return;
    }
    axios
      .get(`http://localhost:8082/favourites/${user.id}`)
      .then((res) => setFavIds(res.data.map(Number))) 
      .catch((err) => console.error("Load favourites", err));
  }, [user]);
  
  const handleLocationChange = (e) => {
    const v = e.target.value;
    setSearchLocation(v);
    setSuggestions(
      v
        ? trendingCities.filter((c) =>
            c.toLowerCase().includes(v.toLowerCase())
          )
        : []
    );
  };
  const handleSelectSuggestion = (loc) => {
    setSearchLocation(loc);
    setSuggestions([]);
  };

  const handleTravellerClick = (e) => setAnchorEl(e.currentTarget);
  const handleTravellerClose = () => setAnchorEl(null);
  const changeTravellers = (type, dir) => {
    const delta = dir === "inc" ? 1 : -1;
    const clamp = (n, min = 0) => Math.max(n + delta, min);
    if (type === "adults") setAdults((n) => clamp(n, 1));
    if (type === "children") setChildren((n) => clamp(n, 0));
    if (type === "rooms") setRooms((n) => clamp(n, 1));
  };

  const searchHotels = async () => {
    if (!searchLocation) return alert("Please enter a location");
    try {
      const { data } = await axios.get(
        `http://localhost:8082/hotels/search?city=${encodeURIComponent(
          searchLocation
        )}`
      );
      if (!data?.length) {
        alert("No hotels found");
        setHotels([]);
        setFilteredHotels([]);
        return;
      }
      const withRating = data.map((h) => ({
        ...h,
        rating: (Math.random() * 1 + 4).toFixed(1),
      }));
      setHotels(withRating);
      setFilteredHotels(withRating);
    } catch (err) {
      console.error(err);
      alert("Error fetching hotels");
    }
  };

  const applyFilters = () => {
    let res = [...hotels];
    if (maxPrice) res = res.filter((h) => h.price <= +maxPrice);
    setFilteredHotels(res);
  };

  const toggleHotel = async (id) => {
    if (expandedHotelId === id) {
      setExpandedHotelId(null);
      return;
    }
    setExpandedHotelId(id);
    if (!roomsByHotel[id]) {
      try {
        setLoadingRooms(true);
        const res = await axios.get(`http://localhost:8082/hotels/${id}`);
        setRoomsByHotel((prev) => ({ ...prev, [id]: res.data.rooms || [] }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingRooms(false);
      }
    }
  };

  const handleBookNow = useCallback(
    (hotelId) => {
      if (!user) {
        setSnackOpen(true);
        setTimeout(() => navigate("/login"), 2500);
        return;
      }
      navigate(`/hotelbookingpage/${hotelId}`, {
        state: {
          hotelId,
          checkIn: fromDate ? fromDate.format("YYYY-MM-DD") : null,
          checkOut: toDate ? toDate.format("YYYY-MM-DD") : null,
          guests: adults + children,
          rooms,
        },
      });
    },
    [user, navigate, fromDate, toDate, adults, children, rooms]
  );

  
const toggleFavourite = async (hotelIdRaw) => {
  const hotelId = Number(hotelIdRaw);

  
  if (!user) {
    setSnackOpen(true);
    setTimeout(() => navigate("/login"), 2500);
    return;
  }

  const already = favIds.includes(hotelId);

  
  setFavIds((ids) =>
    already ? ids.filter((id) => id !== hotelId) : [...ids, hotelId]
  );

  try {
    if (already) {
      
      await axios.delete("http://localhost:8082/favourites", {
        data: { userId: user.id, hotelId },
      });
    } else {
      await axios.post("http://localhost:8082/favourites", {
        userId: user.id,
        hotelId,
      });
    }
  } catch (err) {
    console.error("Favourite toggle error", err);
    
    setFavIds((ids) =>
      already ? [...ids, hotelId] : ids.filter((id) => id !== hotelId)
    );
  }
};


  return (
    <>
      {user ? <GuestAppBar /> : <NavBar />}

      <div className="hotel-listing-container">
       
        <div className="hotel-filters">
          <Box
            display="flex"
            flexDirection="column"
            gap={2}
            p={2}
            // border="1px solid #e0e0e0"
            borderRadius={2}
            bgcolor="#fff"
          >
            
            <Box position="relative">
              <TextField
                fullWidth
                label="Where are you going?"
                value={searchLocation}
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
                  width="100%"
                  bgcolor="#fff"
                   border="1px solid #ccc"
                  borderRadius={1}
                  zIndex={10}
                >
                  {suggestions.map((loc) => (
                    <Box
                      key={loc}
                      p={1}
                      sx={{
                        cursor: "pointer",
                        "&:hover": { bgcolor: "#1a237e", color: "#fff" },
                      }}
                      onClick={() => handleSelectSuggestion(loc)}
                    >
                      {loc}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>

           
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="From"
                value={fromDate}
                onChange={setFromDate}
                disablePast
                slotProps={{
                  textField: {
                    sx: {
                      width: "100%",
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    },
                  },
                }}
              />
              <DatePicker
                label="To"
                value={toDate}
                onChange={setToDate}
                disablePast
                minDate={fromDate}
                slotProps={{
                  textField: {
                    sx: {
                      width: "100%",
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    },
                  },
                }}
              />
            </LocalizationProvider>

            
            <TextField
              label="Travellers & Rooms"
              value={`${adults + children} travellers, ${rooms} room${
                rooms > 1 ? "s" : ""
              }`}
              onClick={handleTravellerClick}
              readOnly
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />
            <Popover
              id="traveller-pop"
              open={openTraveller}
              anchorEl={anchorEl}
              onClose={handleTravellerClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
              <Box p={2} width={220}>
                {["adults", "children", "rooms"].map((type) => (
                  <Box
                    key={type}
                    display="flex"
                    justifyContent="space-between"
                    mb={1}
                  >
                    <Typography sx={{ textTransform: "capitalize" }}>
                      {type}
                    </Typography>
                    <Box>
                      <Button
                        onClick={() => changeTravellers(type, "dec")}
                        sx={{ minWidth: 30 }}
                      >
                        -
                      </Button>
                      <Typography display="inline" mx={1}>
                        {type === "adults"
                          ? adults
                          : type === "children"
                          ? children
                          : rooms}
                      </Typography>
                      <Button
                        onClick={() => changeTravellers(type, "inc")}
                        sx={{ minWidth: 30 }}
                      >
                        +
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Popover>

            
            <Button
              variant="contained"
              onClick={searchHotels}
              sx={{ bgcolor: "#1a237e", "&:hover": { bgcolor: "#1a237e" } }}
            >
              Search
            </Button>

            
            <Box mt={3} className="price-slider-container">
              <Typography sx={{ mb: 1, color: "#1a237e" }}>
                Your Budget (per night): ₹{maxPrice || "—"}
              </Typography>
              <Slider
                value={maxPrice || 0}
                onChange={(_, v) => setMaxPrice(v)}
                min={0}
                max={50000}
                step={200}
                valueLabelDisplay="auto"
              />
              <Button
                variant="outlined"
                fullWidth
                onClick={applyFilters}
                sx={{ mt: 2 }}
              >
                Apply Filters
              </Button>
            </Box>
          </Box>
        </div>

       
        <div className="hotel-results-row">
          {filteredHotels.length === 0 ? (
            <p>No hotels At Your Budget.</p>
          ) : (
            filteredHotels.map((hotel) => {
              const isFav = favIds.includes(Number(hotel.id));
              return (
                <div className="hotel-card-row" key={hotel.id}>
                  <div className="rating-badge">{hotel.rating}</div>

                  
                  <div style={{ position: "relative" }}>
                    <img
                      src={`data:image/jpeg;base64,${hotel.hotelImageBase64}`}
                      alt={hotel.name}
                      className="hotel-image-row"
                    />
                    <IconButton
                      onClick={() => toggleFavourite(hotel.id)}
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        bgcolor: "rgba(255,255,255,0.85)",
                        "&:hover": { bgcolor: "rgba(255,255,255,1)" },
                        p: 0.5,
                      }}
                    >
                      {isFav ? (
                        <Favorite color="error" fontSize="small" />
                      ) : (
                        <FavoriteBorder fontSize="small" />
                      )}
                    </IconButton>
                  </div>

                  
                  <div className="hotel-card-content">
                    <h4>{hotel.name}</h4>
                    <p  className="hotel-location">
                      {hotel.address}, {hotel.city}
                    </p>
                    <p className="hotel-description">{hotel.description}</p>
                    <div className="hotel-price">₹{hotel.price}/night</div>

                    <div
                      className="toggle-arrow-text"
                      onClick={() => toggleHotel(hotel.id)}
                    >
                      {expandedHotelId === hotel.id ? (
                        <>
                          Hide Rooms&nbsp;
                          <FaChevronUp />
                        </>
                      ) : (
                        <>
                          View Rooms&nbsp;
                          <FaChevronDown />
                        </>
                      )}
                    </div>

                    {expandedHotelId === hotel.id && (
                      <div className="room-section">
                        {loadingRooms ? (
                          <p>Loading rooms...</p>
                        ) : roomsByHotel[hotel.id]?.length > 0 ? (
                          <>
                            <div className="room-list">
                              {roomsByHotel[hotel.id].map((room) => (
                                <div key={room.id} className="room-card">
                                  <img
                                    src={`data:image/jpeg;base64,${room.roomImageBase64}`}
                                    alt="Room"
                                    className="room-image"
                                  />
                                  <h5>{room.roomType}</h5>
                                  <p>₹{room.roomPrice}</p>
                                </div>
                              ))}
                            </div>
                            <div className="room-book-now-container">
                              <button
                                className="book-now-button"
                                onClick={() => handleBookNow(hotel.id)}
                              >
                                Book Now
                              </button>
                            </div>
                          </>
                        ) : (
                          <p>No rooms found for this hotel.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

     
      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        autoHideDuration={2500}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        TransitionProps={{ timeout: 250 }}
      >
        <Alert severity="warning" variant="filled" sx={{ fontWeight: 600 }}>
          Login&nbsp;before&nbsp;booking
        </Alert>
      </Snackbar>
    </>
  );
};

export default HotelListing;
