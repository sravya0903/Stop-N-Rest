import React, { useEffect, useMemo, useState } from "react";
import {
  TextField,
  MenuItem,
  Breadcrumbs,
  Link,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { Link as RouterLink, useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";
import {
  eachDayOfInterval,
  format,
  startOfMonth,
  endOfMonth,
  isBefore,
  startOfToday,
} from "date-fns";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import { useAuth } from "../context/AuthContext";
import GuestAppBar from "../components/GuestAppBar";
import "./HotelBookingPage.css";

export default function HotelBookingPage() {
 
  const { hotelId: urlId }  = useParams();
  const navState            = useLocation().state || {};
  const hotelId             = urlId || navState.hotelId;
  const { checkIn: initIn, checkOut: initOut } = navState;
  const { user }            = useAuth();
  const navigate            = useNavigate();

  
  const [hotelName, setHotelName]   = useState("");
  const [priceLookup, setPrice]     = useState({});
  const [capacityLookup, setCap]    = useState({});
  const [roomTypes, setTypes]       = useState([]);

  useEffect(() => {
    if (!hotelId) return;
    axios.get(`http://localhost:8082/hotels/${hotelId}`).then((res) => {
      const p = {}, c = {};
      (res.data.rooms || []).forEach((r) => {
        if (!p[r.roomType] || r.roomPrice < p[r.roomType]) p[r.roomType] = r.roomPrice;
        c[r.roomType] = r.numOfRooms;
      });
      setPrice(p);
      setCap(c);
      setTypes(Object.keys(p));
      setHotelName(res.data.name || res.data.hotelName || "");
    });
  }, [hotelId]);

  
  const [form, setForm] = useState({
    name:   user?.name  || "",
    email:  user?.email || "",
    phone:  "",
    roomType: "",
    qty:    1,
    guests: 1,
  });
  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  
  const [dateRange, setDateRange] = useState(
    initIn && initOut ? [new Date(initIn), new Date(initOut)] : null
  );
  const [remainingMap, setRemainingMap] = useState({});
  const [activeMonth,  setActiveMonth]  = useState(new Date());

  
  const fetchMonth = async (roomType, monthStart) => {
    const cap = capacityLookup[roomType] || 0;
    const start = startOfMonth(monthStart);
    const end   = endOfMonth(monthStart);

    const promises = eachDayOfInterval({ start, end }).map((d) => {
      const inStr = format(d, "yyyy-MM-dd");
      const next  = dayjs(d).add(1, "day").format("YYYY-MM-DD");
      return axios
        .get(`http://localhost:8083/api/bookings/hotel/${hotelId}/count`, {
          params: { roomType, checkIn: inStr, checkOut: next },
        })
        .then((res) => ({ key: inStr, left: cap - res.data }));
    });

    try {
      const results = await Promise.all(promises);
      const map = {};
      results.forEach(({ key, left }) => (map[key] = left));
      setRemainingMap((prev) => ({ ...prev, ...map }));
    } catch (err) {
      console.error("Availability fetch failed", err);
    }
  };

  
  useEffect(() => {
    if (form.roomType && capacityLookup[form.roomType]) {
      fetchMonth(form.roomType, activeMonth);
    }
  }, [form.roomType, capacityLookup, activeMonth]);

  
  const nights = useMemo(() => {
    if (!dateRange) return 1;
    const diff = dayjs(dateRange[1]).diff(dayjs(dateRange[0]), "day");
    return diff > 0 ? diff : 1;
  }, [dateRange]);

  const totalAmount = useMemo(() => {
    const price = priceLookup[form.roomType] || 0;
    return price * form.qty * nights;
  }, [priceLookup, form.roomType, form.qty, nights]);

  const remainingForRange = useMemo(() => {
    if (!dateRange || !form.roomType) return null;
    const [s, e] = dateRange;
    let min = Infinity;
    eachDayOfInterval({ start: s, end: dayjs(e).subtract(1, "day").toDate() }).forEach((d) => {
      const left = remainingMap[format(d, "yyyy-MM-dd")];
      if (left !== undefined) min = Math.min(min, left);
    });
    return isFinite(min) ? min : null;
  }, [dateRange, remainingMap, form.roomType]);

  
  const overCapacity = form.guests > form.qty * 3;

  
  const tileDisabled = ({ date }) => {
    const key = format(date, "yyyy-MM-dd");
    return (
      isBefore(date, startOfToday()) ||
      (remainingMap[key] !== undefined && remainingMap[key] <= 0)
    );
  };
  const tileClassName = ({ date, view }) => {
    if (view !== "month" || !form.roomType) return "";
    const key = format(date, "yyyy-MM-dd");
    if (isBefore(date, startOfToday())) return "";
    if (remainingMap[key] === 0) return "sold-out-day";
    if (remainingMap[key] > 0)  return "available-day";
    return "";
  };
  const tileContent = ({ date }) => {
    const key = format(date, "yyyy-MM-dd");
    const rem = remainingMap[key];
    return rem > 0 && rem < (capacityLookup[form.roomType] || 0) ? (
      <span className="rem-count">{rem}</span>
    ) : null;
  };

  
  const submit = async () => {
    if (!user) return alert("Login first");
    if (!form.roomType) return alert("Select a room type");
    if (!dateRange)    return alert("Select your dates");

    if (overCapacity)
      return alert("Max 3 guests allowed per room. Please increase rooms.");

    if (remainingForRange !== null && form.qty > remainingForRange)
      return alert(`Only ${remainingForRange} room(s) left for those nights`);

    const payload = {
      userId: user.id,
      hotelId,
      roomType: form.roomType,
      roomsRequested: form.qty,
      checkIn: format(dateRange[0], "yyyy-MM-dd"),
      checkOut: format(dateRange[1], "yyyy-MM-dd"),
      numberOfGuests: form.guests,
      totalAmount,
      name: form.name,
      email: form.email,
      mobileNumber: form.phone,
    };

    try {
      const { data } = await axios.post("http://localhost:8083/api/bookings", payload);
      navigate("/payment", { state: { bookingId: data.bookingId, totalAmount } });
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  const fldSx = {
    width: "100%",
    transition: "transform .2s",
    "& .MuiInputBase-root.Mui-focused": {
      transform: "scale(1.02)",
      boxShadow: "0 0 6px rgba(26,35,126,.25)",
    },
  };

  
  return (
    <>
      <GuestAppBar />

      <Box sx={{ px: 2 }}>
        <Breadcrumbs sx={{ my: 3 }} aria-label="breadcrumb">
          <Link component={RouterLink} to="/guestdashboard" underline="hover" color="#1a237e">
            GuestDashboard
          </Link>
          <Link component={RouterLink} to="/hotellisting" underline="hover" color="#1a237e">
            HotelListing
          </Link>
          <Typography color="text.primary">HotelBooking</Typography>
        </Breadcrumbs>

        <Box
          sx={{
            maxWidth: 700,
            mx: "auto",
            p: 4,
            background: "#fff",
            borderRadius: 3,
            boxShadow: `
              0 10px 28px -4px rgba(26, 35, 126, 0.45),
              0 18px 48px -8px rgba(26, 35, 126, 0.30)
            `,
          }}
        >
          <Typography variant="h5" align="center" fontWeight={600} mb={3}>
            Book your stay at{" "}
            <Box component="span" fontWeight={700}>
              {hotelName}
            </Box>
          </Typography>

          <Box component="form" display="flex" flexDirection="column" gap={3}>
            <TextField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={onChange}
              required
              sx={fldSx}
            />
            <TextField
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              sx={fldSx}
            />
            <TextField
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
              sx={fldSx}
              inputProps={{ pattern: "[0-9]{10}", title: "10-digit phone" }}
            />

            <TextField
              id="roomTypeField"
              select
              label="Room Type"
              name="roomType"
              value={form.roomType}
              onChange={onChange}
              required
              sx={fldSx}
            >
              {roomTypes.map((rt) => (
                <MenuItem key={rt} value={rt}>
                  {rt} – ₹{priceLookup[rt]} (total {capacityLookup[rt]})
                </MenuItem>
              ))}
            </TextField>

            <Calendar
              className="react-calendar-dynamic"
              selectRange
              value={dateRange}
              onChange={setDateRange}
              onActiveStartDateChange={({ activeStartDate }) =>
                setActiveMonth(activeStartDate)
              }
              tileDisabled={tileDisabled}
              tileContent={tileContent}
              tileClassName={tileClassName}
            />

            {remainingForRange !== null && (
              <Typography
                sx={{
                  color: remainingForRange > 0 ? "green" : "red",
                  fontSize: 14,
                }}
              >
                {remainingForRange} room{remainingForRange !== 1 ? "s" : ""} left
                for selected range
              </Typography>
            )}

            <TextField
              label="Rooms"
              name="qty"
              type="number"
              value={form.qty}
              onChange={onChange}
              inputProps={{ min: 1, max: remainingForRange || undefined }}
              required
              sx={fldSx}
            />

            <TextField
              label="Guests"
              name="guests"
              type="number"
              value={form.guests}
              onChange={onChange}
              inputProps={{ min: 1 }}
              required
              sx={fldSx}
              error={overCapacity}
              helperText={
                overCapacity
                  ? "Max 3 guests per room. Increase rooms or lower guests."
                  : ""
              }
            />

            <Typography>
              <strong>Total:</strong> ₹{totalAmount} ({nights} night
              {nights > 1 ? "s" : ""})
            </Typography>

            <Box display="flex" justifyContent="center" gap={2} mt={2}>
              <Button
                variant="contained"
                onClick={submit}
                disabled={
                  (remainingForRange !== null && remainingForRange < 1) ||
                  overCapacity
                }
                sx={{
                  px: 4,
                  py: 1.25,
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Proceed to Payment
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => navigate("/guestdashboard")}
                sx={{
                  px: 2,
                  py: 1.25,
                  borderRadius: 2,
                  textTransform: "none",
                }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
