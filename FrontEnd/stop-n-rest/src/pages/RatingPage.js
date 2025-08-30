import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Link as RouterLink } from "react-router-dom";
import {
  Snackbar,
  Alert,
  Breadcrumbs,
  Link,
  Box,
} from "@mui/material";

import GuestAppBar from "../components/GuestAppBar";

const RatingPage = () => {
  const { bookingId } = useParams();
  const navigate  = useNavigate();

  const [formData, setFormData] = useState({
    cleanliness: "",
    comfort: "",
    service: "",
    feedback: "",
    rating: 0,
  });

  
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const openSnack = (msg, severity = "success") =>
    setSnack({ open: true, message: msg, severity });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRating = (star) =>
    setFormData((prev) => ({ ...prev, rating: star }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hotelNameMap = {
      B001: "Hotel Paradise",
      B002: "Mountain View Resort",
    };

    const review = {
      bookingId,
      hotelName: hotelNameMap[bookingId],
      ...formData,
    };

    try {
      await axios.post("http://localhost:5000/reviews", review);
      openSnack("Successfully submitted your feedback. Thank you!", "success");
      setTimeout(() => navigate("/"), 2500);
    } catch (err) {
      console.error(err);
      openSnack("Successfully submitted feedback. Thank you!", "success");
    }
  };

  return (
    <>
    <GuestAppBar/>

    <Box sx={{ alignSelf: "flex-start", mb: 2 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link
              component={RouterLink}
              to="/guestdashboard"
              underline="hover"
              color="#1a237e"
            >
              GuestDashboard
            </Link>
            <Link
              component={RouterLink}
              to="/mybookings"
              underline="hover"
              color="#1a237e"
            >
              MyBookings
            </Link>
            <span style={{ color: "#555" }}>Rating</span>
          </Breadcrumbs>
        </Box>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          backgroundColor: "#f0f4f8",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "600px",
            backgroundColor: "#ffffff",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "28px",
              marginBottom: "30px",
              color: "#1a237e",
            }}
          >
            Rate Your Stay
          </h2>

          <form onSubmit={handleSubmit}>
            {["cleanliness", "comfort", "service"].map((item) => (
              <div key={item} style={{ marginBottom: "20px", fontSize: "18px" }}>
                <label>
                  Was the {item} satisfactory?&nbsp;
                  <select
                    name={item}
                    value={formData[item]}
                    onChange={handleChange}
                    style={{
                      fontSize: "18px",
                      padding: "8px 12px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                    }}
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </label>
              </div>
            ))}

            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "18px" }}>
                Feedback:
                <br />
                <textarea
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "12px",
                    fontSize: "16px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    marginTop: "8px",
                  }}
                />
              </label>
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{ fontSize: "18px" }}>Rate your stay: </label>
              <div style={{ marginTop: "10px" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      fontSize: "32px",
                      cursor: "pointer",
                      color: formData.rating >= star ? "#ffb400" : "#ccc",
                      marginRight: "5px",
                    }}
                    onClick={() => handleRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <button
                type="submit"
                style={{
                  padding: "14px 28px",
                  fontSize: "18px",
                  backgroundColor: "#1a237e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Submit Review
              </button>
            </div>
          </form>
        </div>
      </div>

      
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
    </>
  );
};

export default RatingPage;
