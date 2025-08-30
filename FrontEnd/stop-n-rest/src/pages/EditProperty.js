import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import OwnerAppBar from "../components/OwnerAppBar";
import Footer from "../components/Footer";
import {
  Snackbar,
  Alert,
  Breadcrumbs,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import "./EditProperty.css";


const dataURLtoBlob = (dataUrl) => {
  const [meta, content] = dataUrl.split(",");
  const mime = meta.match(/data:(.*?);/)[1];
  const bytes = atob(content);
  const buf = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) buf[i] = bytes.charCodeAt(i);
  return new Blob([buf], { type: mime });
};

const EditProperty = () => {
  const { id: hotelId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [hotelData, setHotelData] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [roomPreviews, setRoomPreviews] = useState([]);

  
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");
  const [snackSeverity, setSnackSeverity] = useState("success");

  const openSnack = (msg, severity = "success") => {
    setSnackMsg(msg);
    setSnackSeverity(severity);
    setSnackOpen(true);
  };
  const handleSnackClose = (_, r) => r !== "clickaway" && setSnackOpen(false);


  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8082/hotels/${hotelId}`
        );

        setHotelData(data);
        setRooms(
          (data.rooms || []).map((r) => ({ numOfRooms: r.numOfRooms ?? "", ...r }))
        );

        setImagePreview(
          data.hotelImageBase64
            ? `data:image/jpeg;base64,${data.hotelImageBase64}`
            : null
        );
        setRoomPreviews(
          (data.rooms || []).map((r) =>
            r.roomImageBase64
              ? `data:image/jpeg;base64,${r.roomImageBase64}`
              : null
          )
        );
      } catch (err) {
        console.error(err);
        openSnack("Unable to fetch hotel data", "error");
      }
    })();
  }, [hotelId]);

  
  const handleHotelChange = useCallback(
    (e) => setHotelData((p) => ({ ...p, [e.target.name]: e.target.value })),
    []
  );

  const handleRoomChange = useCallback((idx, e) => {
    const { name, value } = e.target;
    setRooms((p) => {
      const c = [...p];
      c[idx] = { ...c[idx], [name]: value };
      return c;
    });
  }, []);


  const handleHotelImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fr = new FileReader();
    fr.onloadend = () => setImagePreview(fr.result);
    fr.readAsDataURL(file);
    setHotelData((p) => ({ ...p, hotelImage: file }));
  };

  const handleRoomImageChange = (idx, file) => {
    if (!file) return;
    const fr = new FileReader();
    fr.onloadend = () =>
      setRoomPreviews((p) => {
        const c = [...p];
        c[idx] = fr.result;
        return c;
      });
    fr.readAsDataURL(file);

    setRooms((p) => {
      const c = [...p];
      c[idx] = { ...c[idx], roomImage: file };
      return c;
    });
  };

 
  const addRoom = () => {
    setRooms((p) => [
      ...p,
      { roomType: "", roomPrice: "", numOfRooms: "", features: "", roomImage: null },
    ]);
    setRoomPreviews((p) => [...p, null]);
  };

  const removeRoom = (idx) => {
    setRooms((p) => p.filter((_, i) => i !== idx));
    setRoomPreviews((p) => p.filter((_, i) => i !== idx));
  };

 
  const handleSave = async () => {
    try {
      const payload = {
        ...hotelData,
        ownerId: user?.id,
        rooms: rooms.map((r) => ({
          id: r.id,
          roomType: r.roomType,
          roomPrice: r.roomPrice,
          numOfRooms: r.numOfRooms,
          features: r.features,
        })),
      };

      const fd = new FormData();
      fd.append("hotel", new Blob([JSON.stringify(payload)], { type: "application/json" }));
      if (hotelData.hotelImage instanceof File) fd.append("hotelImage", hotelData.hotelImage);

      rooms.forEach((r, idx) => {
        if (r.roomImage instanceof File) fd.append("roomImages", r.roomImage);
        else if (roomPreviews[idx]) fd.append("roomImages", dataURLtoBlob(roomPreviews[idx]));
        else fd.append("roomImages", new Blob([]));
      });

      await axios.put(`http://localhost:8082/hotels/update/${hotelId}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      openSnack("Hotel updated successfully!");
      setTimeout(() => navigate("/viewproperties"), 2500);
    } catch (err) {
      console.error(err);
      openSnack("Failed to update hotel", "error");
    }
  };

  if (!hotelData) return <p>Loading...</p>;

  return (
    <>
      {/* Sticky bar */}
      <div style={{ position: "sticky", top: 0, zIndex: 1100 }}>
        <OwnerAppBar />
      </div>

      {/* Breadcrumbs */}
      <div className="breadcrumbs-container">
        <Breadcrumbs aria-label="breadcrumb">
          <MuiLink component={RouterLink} to="/ownerdashboard" underline="hover">
            OwnerDashboard
          </MuiLink>
          <MuiLink component={RouterLink} to="/viewproperties" underline="hover">
            ViewProperties
          </MuiLink>
          <Typography color="text.primary">EditProperty</Typography>
        </Breadcrumbs>
      </div>

      {/* Two‑column card */}
      <div className="edit-property-container">
        <div className="edit-form-wrapper grid-two">
          <h2 className="edit-title full-span">
            Edit Hotel&nbsp;{hotelData.name}
          </h2>

          {/* left column */}
          <div className="left-pane">
            <label>Hotel Name</label>
            <input name="name" value={hotelData.name} onChange={handleHotelChange} />

            <label>Address</label>
            <input name="address" value={hotelData.address} onChange={handleHotelChange} />

            <label>City</label>
            <input name="city" value={hotelData.city} onChange={handleHotelChange} />

            <label>Base Price&nbsp;(INR)</label>
            <input
              type="number"
              name="price"
              value={hotelData.price}
              onChange={handleHotelChange}
            />

            <label>Description</label>
            <textarea
              name="description"
              rows="3"
              value={hotelData.description}
              onChange={handleHotelChange}
            />

            <label>Hotel Image</label>
            <input type="file" onChange={handleHotelImageChange} />
            {imagePreview && (
              <img src={imagePreview} alt="Hotel" className="hotel-image-preview" />
            )}
          </div>

          {/* right column */}
          <div className="right-pane">
            <h3>Rooms</h3>

            {rooms.map((room, idx) => (
              <div key={idx} className="edit-room">
                <label>Room Type</label>
                <input
                  name="roomType"
                  value={room.roomType}
                  onChange={(e) => handleRoomChange(idx, e)}
                />

                <label>Room Price&nbsp;(INR)</label>
                <input
                  type="number"
                  name="roomPrice"
                  value={room.roomPrice}
                  onChange={(e) => handleRoomChange(idx, e)}
                />

                <label>Number of Rooms</label>
                <input
                  type="number"
                  name="numOfRooms"
                  value={room.numOfRooms}
                  onChange={(e) => handleRoomChange(idx, e)}
                  min={0}
                />

                <label>Features</label>
                <input
                  name="features"
                  value={room.features}
                  onChange={(e) => handleRoomChange(idx, e)}
                  placeholder="AC, Wi‑Fi"
                />

                <label>Room Image</label>
                <input
                  type="file"
                  onChange={(e) => handleRoomImageChange(idx, e.target.files[0])}
                />
                {roomPreviews[idx] && (
                  <img src={roomPreviews[idx]} alt="Room" className="room-image-preview" />
                )}

                {/* remove button */}
                {rooms.length > 1 && (
                  <button
                    type="button"
                    className="remove-room-btn"
                    onClick={() => removeRoom(idx)}
                  >
                    🗑️ Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              className="add-room-btn"
              onClick={addRoom}
            >
              + Add Room
            </button>
          </div>

          {/* centered save */}
          <button className="save-button full-span" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>

      {/* Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleSnackClose} severity={snackSeverity} sx={{ width: "100%" }}>
          {snackMsg}
        </Alert>
      </Snackbar>

      <Footer />
    </>
  );
};

export default EditProperty;
