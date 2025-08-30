import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import GuestAppBar from "../components/GuestAppBar";
import { useAuth } from "../context/AuthContext";
import Footer from '../components/Footer';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [bookingToCancelId, setBookingToCancelId] = useState(null);
  const [bookingToCancelDisplayId, setBookingToCancelDisplayId] = useState(null);

  const [snack, setSnack] = useState({ open: false, message: "", severity: "info" });
  const showSnack = (m, sev = "info") => setSnack({ open: true, message: m, severity: sev });

  const navigate = useNavigate();
  const { user } = useAuth();
  const userId = user?.id;

  
  useEffect(() => {
    if (!userId) return;

    (async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`http://localhost:8083/api/bookings/user/${userId}`);

        const enriched = await Promise.all(
          data.map(async (bk) => {
            let hotelName = "Unknown Hotel",
              hotelImage = "";
            try {
              const h = await axios.get(`http://localhost:8082/hotels/${bk.hotelId}`);
              hotelName = h.data.name;
              hotelImage = h.data.hotelImageBase64
                ? `data:image/jpeg;base64,${h.data.hotelImageBase64}`
                : "";
            } catch (err) {
              console.error("Hotel fetch failed:", err);
            }
            return { ...bk, hotelName, hotelImage, status: "Confirmed" };
          })
        );

        setBookings(enriched);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setBookings([]);
        showSnack("Failed to load bookings", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  
  const handleRateNow      = (b) => navigate("/rate", { state: b });
  const handleCancelDialog = (b) => {
    setBookingToCancelId(b.id);
    setBookingToCancelDisplayId(b.bookingId);
    setCancelDialogOpen(true);
  };
  const confirmCancelBooking = async () => {
    if (!bookingToCancelId) return;
    try {
      await axios.delete(`http://localhost:8083/api/bookings/${bookingToCancelId}`);
      setBookings((prev) => prev.filter((b) => b.id !== bookingToCancelId));
      // showSnack("Booking cancelled successfully", "success");
      showSnack("Booking cancelled successfully", "success");
   setTimeout(() => {
  setSnack({
    open: true,
    message: "Your amount will be refunded soon",
    severity: "info",
    position: { vertical: "top", horizontal: "left" },
  });
}, 1500);

    } catch (err) {
      console.error("Cancel error:", err);
      showSnack("Failed to cancel booking. Please try again.", "error");
    } finally {
      setCancelDialogOpen(false);
      setBookingToCancelId(null);
      setBookingToCancelDisplayId(null);
    }
  };

  
  return (
    <>
      <GuestAppBar />
      <div
        style={{
          padding: "40px",
          fontFamily: "Arial, sans-serif",
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 600, color: "#01579b" }}>
          My Bookings
        </Typography>

        {/* loading state */}
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : bookings.length ? (
          bookings.map((b) => {
            const canRate  = new Date() >= new Date(`${b.checkOut}T00:00:00`);
            const canEdit  = new Date() <  new Date(`${b.checkIn}T00:00:00`);
            const canCancel= canEdit; // same rule: before check‑in only

            return (
              <Box key={b.id} display="flex" justifyContent="center">
                <Box
                  sx={{
                    display: "flex",
                    backgroundColor: "#fff",
                    borderRadius: 2,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                    mb: 3,
                    width: "55%",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={b.hotelImage || "https://via.placeholder.com/240x240?text=No+Image"}
                    alt={b.hotelName}
                    style={{ width: 240, height: 240, objectFit: "cover" }}
                  />
                  <Box sx={{ p: 3, pl: 5, flex: 1 }}>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      <strong>{b.hotelName}</strong>
                    </Typography>
                    <Typography><strong>Booking ID:</strong> {b.bookingId}</Typography>
                    <Typography><strong>Check-In:</strong> {b.checkIn}</Typography>
                    <Typography><strong>Check-Out:</strong> {b.checkOut}</Typography>
                    <Typography><strong>No. of Rooms:</strong>  {b.roomsBooked}</Typography>
                    <Typography><strong>No. of Guests:</strong> {b.numberOfGuests}</Typography>
                    <Typography><strong>Total Amount:</strong> ₹{b.totalAmount}</Typography>
                    <Typography><strong>Room Type:</strong> {b.roomType}</Typography>
                    <Typography sx={{ color: "green" }}><strong>Status:</strong> {b.status}</Typography>

                    <Box sx={{ mt: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
                      <Button
                        variant="contained"
                        sx={{ backgroundColor: "#1a237e" }}
                        onClick={() => canRate && handleRateNow(b)}
                        disabled={!canRate}
                      >
                        Rate Now
                      </Button>
                      <Button
                        variant="contained"
                        sx={{ backgroundColor: "#0288d1" }}
                        onClick={() => canEdit && navigate(`/editbooking/${b.hotelId}`)}
                        disabled={!canEdit}
                      >
                        Edit Booking
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => canCancel && handleCancelDialog(b)}
                        disabled={!canCancel}
                      >
                        Cancel Booking
                      </Button>
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })
        ) : (
          <Typography variant="body1" align="center" sx={{ mt: 4 }}>
            You have no bookings yet.
          </Typography>
        )}

        {/* Cancel dialog */}
        <Dialog open={cancelDialogOpen} onClose={() => setCancelDialogOpen(false)}>
          <DialogTitle>Cancel Booking</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to cancel booking <b>{bookingToCancelDisplayId}</b>? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCancelDialogOpen(false)}>Close</Button>
            <Button variant="contained" color="error" onClick={confirmCancelBooking}>
              Confirm Cancel
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snack.open}
          autoHideDuration={4000}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity={snack.severity}
            sx={{ width: "100%" }}
            onClose={() => setSnack((s) => ({ ...s, open: false }))}
          >
            {snack.message}
          </Alert>
        </Snackbar>
      </div>
      <Footer/>
    </>
  );
};

export default MyBookings;
