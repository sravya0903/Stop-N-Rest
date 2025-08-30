import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
} from "@mui/material";
import { CSVLink } from "react-csv";
import { useAuth } from "../context/AuthContext";
import OwnerAppBar from "../components/OwnerAppBar";

const ViewBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  /* ───────── fetch hotels → bookings ───────── */
  useEffect(() => {
    if (!user?.id) return;

    (async () => {
      try {
        const { data: hotels } = await axios.get(
          `http://localhost:8082/hotels/owner/${user.id}`
        );

        const all = await Promise.all(
          hotels.map(async (h) => {
            try {
              const { data: bks } = await axios.get(
                `http://localhost:8083/api/bookings/hotel/${h.id}`
              );
              return bks.map((b) => ({ ...b, hotelName: h.name }));
            } catch {
              return [];
            }
          })
        );

        setBookings(all.flat());
      } catch (err) {
        console.error("Fetch error:", err);
      }
    })();
  }, [user?.id]);

  /* CSV headers */
  const headers = [
    { label: "Hotel Name", key: "hotelName" },
    { label: "Guest Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Mobile No", key: "mobileNumber" },
    { label: "Booking ID", key: "bookingId" },
    { label: "Check-In", key: "checkIn" },
    { label: "Check-Out", key: "checkOut" },
    { label: "Rooms", key: "roomsBooked" },
    { label: "Guests", key: "numberOfGuests" },
    { label: "Room Type", key: "roomType" },
    { label: "Amount", key: "totalAmount" },
  ];

  /* ───────── UI ───────── */
  return (
    <>
      <OwnerAppBar />

      <Container sx={{ mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          Hotel Bookings Overview
        </Typography>

        {/* download button */}
        <Box display="flex" justifyContent="flex-end" mb={2}>
          <CSVLink
            data={bookings}
            headers={headers}
            filename={`bookings_owner_${user.id}.csv`}
            style={{ textDecoration: "none" }}   /* keeps button styling */
          >
            <Button variant="outlined">Download CSV</Button>
          </CSVLink>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#1a237e" }}>
                {[
                  "Hotel",
                  "Guest Name",
                  "Email",
                  "Mobile No",
                  "Booking ID",
                  "Check-In",
                  "Check-Out",
                  "Rooms",
                  "Guests",
                  "Room Type",
                  "Amount (₹)",
                ].map((h) => (
                  <TableCell key={h} sx={{ color: "white", fontWeight: "bold" }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>{b.hotelName}</TableCell>
                  <TableCell>{b.name}</TableCell>
                  <TableCell>{b.email}</TableCell>
                  <TableCell>{b.mobileNumber}</TableCell>
                  <TableCell>{b.bookingId}</TableCell>
                  <TableCell>{b.checkIn}</TableCell>
                  <TableCell>{b.checkOut}</TableCell>
                  <TableCell>{b.roomsBooked}</TableCell>
                  <TableCell>{b.numberOfGuests}</TableCell>
                  <TableCell>{b.roomType}</TableCell>
                  <TableCell>{b.totalAmount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
};

export default ViewBookings;
