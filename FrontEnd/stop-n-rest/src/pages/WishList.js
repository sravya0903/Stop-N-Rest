import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Grid,
  IconButton,
  Snackbar,
  Alert,
  Typography,
} from "@mui/material";
import { Favorite } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import dayjs from "dayjs";
import "./WishList.css";
import GuestAppBar from "../components/GuestAppBar";
import Footer from '../components/Footer';

const WishList = () => {
  const { user }  = useAuth();
  const navigate  = useNavigate();

  const [snackOpen, setSnackOpen] = useState(false);
  const [hotels, setHotels]       = useState([]);
  const [roomsByHotel, setRooms]  = useState({});
  const [expandedHotelId, setExpanded] = useState(null);
  const [loadingRooms,   setLoading]   = useState(false);


  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data: ids } = await axios.get(
          `http://localhost:8082/favourites/${user.id}`
        );
        if (!ids.length) return;
        const detailCalls = ids.map((id) =>
          axios.get(`http://localhost:8082/hotels/${id}`)
        );
        const results = await Promise.all(detailCalls);
        setHotels(
          results.map((r) => ({
            ...r.data,
            rating: (Math.random() * 1 + 4).toFixed(1),
          }))
        );
      } catch (e) {
        console.error("Load wishlist", e);
      }
    })();
  }, [user]);

  
  const toggleHotel = async (id) => {
    if (expandedHotelId === id) return setExpanded(null);
    setExpanded(id);
    if (!roomsByHotel[id]) {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8082/hotels/${id}`);
        setRooms((p) => ({ ...p, [id]: res.data.rooms || [] }));
      } finally {
        setLoading(false);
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
          checkIn: dayjs().format("YYYY-MM-DD"),
          checkOut: dayjs().add(1, "day").format("YYYY-MM-DD"),
          guests: 2,
          rooms: 1,
        },
      });
    },
    [user, navigate]
  );

  
  if (!user)
    return (
      <Box textAlign="center" mt={4}>
        <p>Please log in to view your wishlist.</p>
      </Box>
    );

  return (
    <>
      <GuestAppBar />

      {/* Page heading */}
      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 3, mb: 2, fontWeight: 800, color: "#1a237e" }}
      >
        Bookmarked Hotels
      </Typography>

      {hotels.length === 0 ? (
        <Box textAlign="center" mt={4}>
          <p>No favourites yet.</p>
        </Box>
      ) : (
        <Grid container spacing={2} sx={{ p: 2 }} justifyContent="center">
          {hotels.map((hotel) => (
            <Grid item xs={12} md={6} key={hotel.id}>
              <div className="wl-card-row">
                <div className="wl-rating-badge">{hotel.rating}</div>

                {/* hotel image */}
                <div style={{ position: "relative" }}>
                  <img
                    src={`data:image/jpeg;base64,${hotel.hotelImageBase64}`}
                    alt={hotel.name}
                    className="wl-image"
                  />
                  <IconButton
                    sx={{
                      position: "absolute",
                      top: 8,
                      left: 8,
                      bgcolor: "rgba(255,255,255,0.85)",
                      p: 0.5,
                    }}
                  >
                    <Favorite color="error" fontSize="small" />
                  </IconButton>
                </div>

                {/* card body */}
                <div className="hotel-card-content">
                  <h4>{hotel.name}</h4>
                  <p className="wl-location">
                    {hotel.address}, {hotel.city}
                  </p>
                  <p className="wl-description">{hotel.description}</p>
                  <div className="hotel-price">₹{hotel.price}/night</div>

                  <div
                    className="wl-toggle-arrow"
                    onClick={() => toggleHotel(hotel.id)}
                  >
                    {expandedHotelId === hotel.id
                      ? "Hide Rooms ▲"
                      : "View Rooms ▼"}
                  </div>

                  {expandedHotelId === hotel.id && (
                    <div className="wl-room-section">
                      {loadingRooms ? (
                        <p>Loading rooms...</p>
                      ) : roomsByHotel[hotel.id]?.length > 0 ? (
                        <>
                          <div className="wl-room-list">
                            {roomsByHotel[hotel.id].map((room) => (
                              <div key={room.id} className="wl-room-card">
                                <img
                                  src={`data:image/jpeg;base64,${room.roomImageBase64}`}
                                  alt="Room"
                                />
                                <h5>{room.roomType}</h5>
                                <p>₹{room.roomPrice}</p>
                              </div>
                            ))}
                          </div>
                          <div className="wl-book-now-container">
                            <button
                              className="wl-book-now-button"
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
            </Grid>
          ))}
        </Grid>
      )}

      {/* login reminder */}
      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        autoHideDuration={2500}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="warning" variant="filled" sx={{ fontWeight: 600 }}>
          Login&nbsp;before&nbsp;booking
        </Alert>
      </Snackbar>
      <Footer/>
    </>
  );
};

export default WishList;
