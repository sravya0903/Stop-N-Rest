import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Tooltip from '@mui/material/Tooltip';
import Footer from '../components/Footer';
import {
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Link as MuiLink,
  Typography,
} from '@mui/material';
import OwnerAppBar from '../components/OwnerAppBar';
import './ViewProperties.css';

const ViewProperties = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const [snackSeverity, setSnackSeverity] = useState('success');

  
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingHotel, setPendingHotel] = useState(null);

  const openSnack = (msg, severity = 'success') => {
    setSnackMsg(msg);
    setSnackSeverity(severity);
    setSnackOpen(true);
  };

  useEffect(() => {
    if (!user?.id) return;
    (async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8082/hotels/owner/${user.id}`
        );
        setHotels(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Failed to load properties. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  
  const handleDeleteClick = async (hotel) => {
    try {
      const { data: bookings } = await axios.get(
        `http://localhost:8083/api/bookings/hotel/${hotel.id}`
      );
      if (Array.isArray(bookings) && bookings.length > 0) {
        openSnack(
          `Hotel "${hotel.name}" has bookings—you cannot delete it.`,
          'error'
        );
        return;
      }
      setPendingHotel(hotel);
      setConfirmOpen(true);
    } catch (err) {
      openSnack(
        err.response?.data?.message ||
          'Could not verify bookings. Please try again.',
        'error'
      );
    }
  };

  
  const handleConfirmDelete = async () => {
    if (!pendingHotel) return;
    setConfirmOpen(false);
    try {
      await axios.delete(
        `http://localhost:8082/hotels/delete/${pendingHotel.id}`
      );
      setHotels((prev) => prev.filter((h) => h.id !== pendingHotel.id));
      openSnack(`"${pendingHotel.name}" removed successfully.`, 'success');
    } catch (err) {
      openSnack(
        err.response?.data?.message ||
          'Failed to delete hotel. Please try again.',
        'error'
      );
    } finally {
      setPendingHotel(null);
    }
  };

  const getImageSrc = (img) =>
    img
      ? img.startsWith('data:') ? img : `data:image/jpeg;base64,${img}`
      : '/placeholder.jpg';

  if (loading)  return <div className="vp-spinner" />;
  if (error)    return <div className="vp-error">{error}</div>;
  if (!hotels.length)
    return <h3 className="vp-empty">You have not added any properties yet.</h3>;

  return (
    <>
      <OwnerAppBar />

      <div className="vp-wrapper">
        <h1 className="vp-heading" style={{ textAlign: 'center', marginTop: 60 }}>
          Here are the hotels added by you
        </h1>

        <div className="hotel-listing-container">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="hotel-card">
              <img
                className="hotel-image"
                src={getImageSrc(hotel.hotelImageBase64 || hotel.hotelImage)}
                alt={hotel.name}
              />

              <div className="hotel-info">
                <h2>{hotel.name}</h2>
                <p>
                  {hotel.address}, {hotel.city}
                </p>
                <p className="hotel-price">₹{hotel.price} / night</p>

                {Array.isArray(hotel.rooms) && hotel.rooms.length > 0 && (
                  <div className="hotel-rooms">
                    <h4>Rooms:</h4>
                    {hotel.rooms.map((room) => (
                      <div key={room.id} className="hotel-room">
                        {room.roomImageBase64 && (
                          <img
                            src={getImageSrc(room.roomImageBase64)}
                            alt={room.roomType}
                            className="room-thumb"
                          />
                        )}
                        <span>
                          {room.roomType} – ₹{room.roomPrice}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="hotel-card-footer">
                <div
                  className="edit-button"
                  onClick={() => navigate(`/edit-hotel/${hotel.id}`)}
                >
                  <EditOutlinedIcon
                    style={{ color: '#1a237e', marginRight: 4 }}
                  />
                  <span style={{ color: '#1a237e', fontWeight: 500 }}>
                    Edit
                  </span>
                </div>

                <Tooltip title="Delete Hotel">
                  <DeleteOutlineIcon
                    onClick={() => handleDeleteClick(hotel)}
                    style={{ color: 'red', cursor: 'pointer' }}
                  />
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* confirm dialog */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete{' '}
            <strong>{pendingHotel?.name}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button color="error" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackOpen(false)}
          severity={snackSeverity}
          sx={{ width: '100%' }}
        >
          {snackMsg}
        </Alert>
      </Snackbar>
      <Footer/>

    </>
  );
};

export default ViewProperties;
