import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  CircularProgress,
  Breadcrumbs,
  Link,
  Snackbar,
  Alert,
} from "@mui/material";
import { Link as RouterLink, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";
import { eachDayOfInterval, format, startOfMonth, endOfMonth } from "date-fns";
import { useAuth } from "../context/AuthContext";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../components/CalendarColors.css";
import GuestAppBar from "../components/GuestAppBar";
import Footer from "../components/Footer";

function EditBooking() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const userId = user?.id;

  /* ---------------- state ---------------- */
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [snack, setSnack] = useState({ open: false, message: "", severity: "info" });

  const showSnack = (message, severity = "info") =>
    setSnack({ open: true, message, severity });

  const handleSnackClose = () => setSnack((p) => ({ ...p, open: false }));

  const [form, setForm] = useState({
    id: null,
    checkIn: "",
    checkOut: "",
    stayNights: 1,
    roomType: "",
    roomsRequested: 1,
    numberOfGuests: 1,
    totalAmount: 0,
  });

  const [roomCap, setRoomCap] = useState(0);
  const [remainingMap, setRemainingMap] = useState({});
  const [activeMonth, setActiveMonth] = useState(new Date());

  
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8083/api/bookings/hotel/${hotelId}`
        );
        const bk = data.find(
          (b) => b.userId === userId && b.hotelId === Number(hotelId)
        );
        if (!bk) {
          showSnack("Booking not found", "error");
          return navigate("/mybookings");
        }

        const { data: hotel } = await axios.get(
          `http://localhost:8082/hotels/${hotelId}`
        );
        const capRow = hotel.rooms.find((r) => r.roomType === bk.roomType);
        setRoomCap(capRow ? capRow.numOfRooms : 0);

        const inD = dayjs(bk.checkIn);
        const outD = dayjs(bk.checkOut);
        const nights = outD.diff(inD, "day") || 1;

        setForm({
          id: bk.id,
          checkIn: inD.format("YYYY-MM-DD"),
          checkOut: outD.format("YYYY-MM-DD"),
          stayNights: nights,
          roomType: bk.roomType,
          roomsRequested: bk.roomsBooked || bk.numberOfRooms,
          numberOfGuests: bk.numberOfGuests,
          totalAmount: bk.totalAmount,
        });
      } catch (err) {
        console.error(err);
        showSnack("Failed to load booking.", "error");
        navigate("/mybookings");
      } finally {
        setLoading(false);
      }
    };
    if (userId && hotelId) load();
  }, [userId, hotelId, navigate]);

  
  const fetchMonth = async (monthStart) => {
    if (!form.roomType || !roomCap) return;
    try {
      const start = startOfMonth(monthStart);
      const end = endOfMonth(monthStart);
      const results = await Promise.all(
        eachDayOfInterval({ start, end }).map((d) => {
          const key = format(d, "yyyy-MM-dd");
          const next = dayjs(d).add(1, "day").format("YYYY-MM-DD");
          return axios
            .get(`http://localhost:8083/api/bookings/hotel/${hotelId}/count`, {
              params: {
                roomType: form.roomType,
                checkIn: key,
                checkOut: next,
              },
            })
            .then((res) => ({ key, left: roomCap - res.data }));
        })
      );
      const map = {};
      results.forEach(({ key, left }) => (map[key] = left));
      setRemainingMap((p) => ({ ...p, ...map }));
    } catch (err) {
      console.error("Availability fetch error", err);
    }
  };

  useEffect(() => {
    fetchMonth(activeMonth);
  }, [activeMonth, form.roomType, roomCap]);

  
  const handleCheckInChange = (d) => {
    const newIn = dayjs(d);
    const newOut = newIn.add(form.stayNights, "day");
    setForm((p) => ({
      ...p,
      checkIn: newIn.format("YYYY-MM-DD"),
      checkOut: newOut.format("YYYY-MM-DD"),
    }));
  };

  const validate = () => {
    const e = {};
    if (!form.checkIn) e.checkIn = "Select check-in";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleUpdate = async () => {
    if (!validate()) return;
    try {
      await axios.put(`http://localhost:8083/api/bookings/${form.id}`, {
        userId,
        hotelId: Number(hotelId),
        roomType: form.roomType,
        roomsRequested: form.roomsRequested,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        numberOfGuests: form.numberOfGuests,
        totalAmount: form.totalAmount,
      });
      showSnack("Booking updated.", "success");
      navigate("/mybookings");
    } catch (err) {
      console.error(err);
      showSnack(err.response?.data?.message || "Update failed", "error");
    }
  };

  
  const tileDisabled = ({ date }) => {
    const k = format(date, "yyyy-MM-dd");
    return remainingMap[k] !== undefined && remainingMap[k] < form.roomsRequested;
  };

  const tileClass = ({ date }) => {
    const k = format(date, "yyyy-MM-dd");
    if (remainingMap[k] !== undefined) {
      return remainingMap[k] >= form.roomsRequested
        ? "available-date"
        : "unavailable-date";
    }
    return "";
  };

  
  if (loading)
    return <CircularProgress sx={{ mt: 6, display: "block", mx: "auto" }} />;

  return (
    <>
      <GuestAppBar />

      {/* ─── Breadcrumbs ─── */}
      <Box sx={{ px: 2, mt: 2 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link
            component={RouterLink}
            to="/guestdashboard"
            underline="hover"
            sx={{ color: "#1a237e", fontWeight: 500 }}>
            GuestDashboard
          </Link>
          <Link
            component={RouterLink}
            to="/mybookings"
            underline="hover"
            sx={{ color: "#1a237e", fontWeight: 500 }}>
            MyBookings
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 500 }}>
            EditBooking
          </Typography>
        </Breadcrumbs>
      </Box>

      <Container maxWidth="sm" sx={{ mt: 3 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            Edit Booking
          </Typography>

          <Calendar
            value={dayjs(form.checkIn).toDate()}
            onChange={handleCheckInChange}
            tileDisabled={tileDisabled}
            tileClassName={tileClass}
            onActiveStartDateChange={({ activeStartDate }) =>
              setActiveMonth(activeStartDate)
            }
          />

          <Box mt={2}>
            <Typography>
              <b>Check-in:</b> {form.checkIn}
            </Typography>
            <Typography>
              <b>Check-out:</b> {form.checkOut}
            </Typography>
          </Box>

          <Typography sx={{ mt: 2 }}>
            <b>Room type:</b> {form.roomType}
          </Typography>
          <Typography>
            <b>Rooms booked:</b> {form.roomsRequested}
          </Typography>
          <Typography>
            <b>Guests:</b> {form.numberOfGuests}
          </Typography>
          <Typography sx={{ mb: 3 }}>
            <b>Total:</b> ₹{form.totalAmount.toLocaleString()}
          </Typography>

          <Box display="flex" justifyContent="space-between">
            <Button variant="outlined" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleUpdate}>
              Update
            </Button>
          </Box>
        </Paper>
      </Container>

      <Footer />

      {/* ─── Snackbar ─── */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          elevation={6}
          variant="filled"
          onClose={handleSnackClose}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default EditBooking;
