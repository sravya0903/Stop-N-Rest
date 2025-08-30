import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AddProperty.css';
import { FaPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import OwnerAppBar from '../components/OwnerAppBar';
import { Snackbar, Alert } from '@mui/material';
import Footer from '../components/Footer';

const blankRoom = {
  roomType: '',
  roomPrice: '',
  numOfRooms: '',
  features: '',
  roomImage: null,
  roomImagePreview: null,
};
const DESCRIPTION_LIMIT = 150;



const hotelFieldLabels = {
  name: 'Hotel Name',
  address: 'Address',
  city: 'City',
  price: 'Price (₹/night)',
};

const roomFieldLabels = {
  roomType: 'Room Type',
  roomPrice: 'Price (₹/night)',
  numOfRooms: 'Number of Rooms',
  features: 'Features',
};

export default function AddProperty() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({
    name: '',
    address: '',
    city: '',
    description: '',
    price: '',
    hotelImage: null,
    proofDocument: null,
  });
  const [heroPreview, setHeroPreview] = useState(null);
  const [proofPreview, setProofPreview] = useState('');
  const [rooms, setRooms] = useState([{ ...blankRoom }]);

  
  const [snackOpen, setSnackOpen] = useState(false);

  useEffect(() => {
    if (!user) navigate('/login', { state: { from: '/addproperty' } });
  }, [user, navigate]);

  // const onField = (e) => setHotel((p) => ({ ...p, [e.target.name]: e.target.value }));
  const onField = (e) => {
    const { name, value } = e.target;
  
    if (name === 'description' && value.length > DESCRIPTION_LIMIT) return; 
    setHotel((p) => ({ ...p, [name]: value }));
  };
  

  const onRoomField = (idx, e) =>
    setRooms((p) => {
      const copy = [...p];
      copy[idx][e.target.name] = e.target.value;
      return copy;
    });

  const onHeroPick = (file) => {
    setHotel((p) => ({ ...p, hotelImage: file }));
    const fr = new FileReader();
    fr.onloadend = () => setHeroPreview(fr.result);
    fr.readAsDataURL(file);
  };

  const onProofPick = (file) => {
    setHotel((p) => ({ ...p, proofDocument: file }));
    setProofPreview(file.name);
  };

  const onRoomImagePick = (idx, file) => {
    const fr = new FileReader();
    fr.onloadend = () =>
      setRooms((p) => {
        const c = [...p];
        c[idx].roomImage = file;
        c[idx].roomImagePreview = fr.result;
        return c;
      });
    fr.readAsDataURL(file);
  };

  const addRoom = () => setRooms((p) => [...p, { ...blankRoom }]);
  const removeRoom = (idx) => setRooms((p) => p.filter((_, i) => i !== idx));

  const handleSnackClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackOpen(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const hotelPayload = {
      ownerId: user?.id,
      name: hotel.name,
      address: hotel.address,
      city: hotel.city,
      description: hotel.description,
      price: Number(hotel.price || 0),
      rooms: rooms.map((r) => ({
        roomType: r.roomType,
        roomPrice: Number(r.roomPrice || 0),
        numOfRooms: parseInt(r.numOfRooms || 0, 10),
        features: r.features,
      })),
    };

    const data = new FormData();
    data.append('hotel', new Blob([JSON.stringify(hotelPayload)], { type: 'application/json' }));
    if (hotel.hotelImage) data.append('hotelImage', hotel.hotelImage);
    if (hotel.proofDocument) data.append('proofDocument', hotel.proofDocument);
    rooms.forEach((r) => {
      if (r.roomImage) data.append('roomImages', r.roomImage);
    });

    try {
      await axios.post('http://localhost:8082/hotels/add', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      
      setSnackOpen(true);
      setTimeout(() => navigate('/viewproperties'), 2500);

      
      setHotel({
        name: '',
        address: '',
        city: '',
        description: '',
        price: '',
        hotelImage: null,
        proofDocument: null,
      });
      setRooms([{ ...blankRoom }]);
      setHeroPreview(null);
      setProofPreview('');
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 1100 }}>
  <OwnerAppBar />
       </div>
      <div className="add-property-container">
        <form
          className="add-property-form"
          onSubmit={onSubmit}
          encType="multipart/form-data"
        >
          <h2>Add New Hotel</h2>

          {['name', 'address', 'city', 'price'].map((f) => (
            <div className="form-group" key={f}>
              <label>{hotelFieldLabels[f]}</label>
              <input
                name={f}
                value={hotel[f]}
                type={f === 'price' ? 'number' : 'text'}
                onChange={onField}
                onFocus={(e) =>
                  e.target.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                required
              />
            </div>
          ))}

          <div className="form-group">
            <label>Hotel Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onHeroPick(e.target.files[0])}
              required
            />
            {heroPreview && (
              <img
                src={heroPreview}
                alt="preview"
                className="room-image-preview"
              />
            )}
          </div>

          <div className="form-group">
            <label>Proof Document (PDF / Image)</label>
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => onProofPick(e.target.files[0])}
              required
            />
            {proofPreview && <p className="filename">{proofPreview}</p>}
          </div>

          <div className="form-group">
  <label>Description</label>
  <textarea
    name="description"
    rows="3"
    value={hotel.description}
    onChange={onField}
    maxLength={DESCRIPTION_LIMIT}          
    required
  />
  <small className={`char-counter${hotel.description.length >= DESCRIPTION_LIMIT ? ' limit' : ''}`}>
    {hotel.description.length < DESCRIPTION_LIMIT
      ? `${hotel.description.length}/${DESCRIPTION_LIMIT} characters`
      : 'Limit reached'}
  </small>
</div>


          <h3>Room Details</h3>
          {rooms.map((r, idx) => (
            <div key={idx} className="room-section">
              {['roomType', 'roomPrice', 'numOfRooms', 'features'].map(
                (field) => (
                  <div key={field} className="form-group">
                    <label>{roomFieldLabels[field]}</label>
                    <input
                      name={field}
                      type={
                        field.includes('Price') || field === 'numOfRooms'
                          ? 'number'
                          : 'text'
                      }
                      value={r[field]}
                      onChange={(e) => onRoomField(idx, e)}
                      onFocus={(e) =>
                        e.target.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        })
                      }
                      required={field !== 'features'}
                    />
                  </div>
                ),
              )}
              <div className="form-group">
                <label>Room Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onRoomImagePick(idx, e.target.files[0])}
                />
                {r.roomImagePreview && (
                  <img
                    src={r.roomImagePreview}
                    alt="room"
                    className="room-image-preview"
                  />
                )}
              </div>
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
            <FaPlus /> Add Room
          </button>

          <button type="submit" className="submit-button">
            Save Hotel
          </button>
        </form>
      </div>

      {/* Snackbar for success */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={2500}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackClose}
          severity="success"
          sx={{ width: '100%' }}
        >
          Hotel added successfully!
        </Alert>
      </Snackbar>
      <Footer />
    </>
  );
}
