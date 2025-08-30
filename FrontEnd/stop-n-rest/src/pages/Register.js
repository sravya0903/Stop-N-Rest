import React, { useState, useRef } from 'react';
import {
  Box, Container, Typography, Paper, TextField, Button, MenuItem, Link
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
 
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
 
const roles = [
  { value: 'guest', label: 'Guest' },
  { value: 'owner', label: 'Owner' },
];
 
const Register = () => {
  const navigate = useNavigate();
  const registerBtnRef = useRef(null);
 
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    mobileNumber: '',
    role: '',
    password: '',
    confirmPassword: ''
  });
 
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
 
  const [passwordChecks, setPasswordChecks] = useState({
    length: false,
    capital: false,
    special: false,
    number: false,
  });
 
  const validatePassword = (password) => {
    setPasswordChecks({
      length: password.length >= 8,
      capital: /[A-Z]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      number: /\d/.test(password),
    });
  };
 
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(formData.mobileNumber)) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
 
    try {
      const payload = {
        email: formData.email,
        name: formData.name,
        mobileNo: formData.mobileNumber,
        password: formData.password,
        role: formData.role
      };
      await axios.post('http://localhost:8081/auth/register', payload);
      toast.success('Registered successfully');
      setTimeout(() => navigate('/login'), 2000); // ✅ updated to wait for 2 seconds
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to register');
    }
  };
 
  return (
<Box sx={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
<ToastContainer position="top-right" autoClose={2000} />
<Box
        sx={{
          flex: 1,
          backgroundColor: '#003366',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          pl: 8,
        }}
>
<motion.div
          initial={{ x: -500, opacity: 0 }}
          animate={{ x: 150, opacity: 1 }}
          transition={{ duration: 1 }}
>
<HotelIcon sx={{ fontSize: 70, mb: 2 }} />
<Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
            Stop‑N‑Rest
</Typography>
<Typography
            variant="h5"
            fontStyle="italic"
            sx={{ maxWidth: 350, lineHeight: 1.4 }}
>
            Unlock a world of Stay with one account
</Typography>
</motion.div>
</Box>
 
      <Box
        flex={1}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f7f7f7'
        }}
>
<Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            width: '100%',
            maxWidth: 400,
            backgroundColor: 'white',
          }}
>
<Typography
            variant="h5"
            fontWeight="bold"
            align="center"
            gutterBottom
            sx={{ mb: 2 }}
>
            Create an Account
</Typography>
<form onSubmit={handleSubmit}>
<TextField label="Email" name="email" fullWidth required margin="normal" onChange={handleChange} />
<TextField label="Name" name="name" fullWidth required margin="normal" onChange={handleChange} />
<TextField
              label="Mobile Number"
              name="mobileNumber"
              fullWidth
              required
              margin="normal"
              inputProps={{ maxLength: 10 }}
              onChange={handleChange}
            />
<TextField
              label="Role"
              name="role"
              select
              fullWidth
              required
              margin="normal"
              value={formData.role}
              onChange={handleChange}
>
              {roles.map((option) => (
<MenuItem key={option.value} value={option.value}>
                  {option.label}
</MenuItem>
              ))}
</TextField>
 
            <TextField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              required
              margin="normal"
              value={formData.password}
              onChange={(e) => {
                handleChange(e);
                validatePassword(e.target.value);
                registerBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              InputProps={{
                endAdornment: (
<InputAdornment position="end">
<IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
>
                      {showPassword ? <Visibility /> : <VisibilityOff />}
</IconButton>
</InputAdornment>
                ),
              }}
            />
 
            <Box sx={{ pl: 1.5, pb: 1 }}>
<Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: passwordChecks.length ? 'green' : 'gray' }}>
                {passwordChecks.length ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" sx={{ color: 'gray' }} />}
<span style={{ marginLeft: '6px' }}>At least 8 characters</span>
</Typography>
<Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: passwordChecks.capital ? 'green' : 'gray' }}>
                {passwordChecks.capital ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" sx={{ color: 'gray' }} />}
<span style={{ marginLeft: '6px' }}>Contains a capital letter</span>
</Typography>
<Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: passwordChecks.special ? 'green' : 'gray' }}>
                {passwordChecks.special ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" sx={{ color: 'gray' }} />}
<span style={{ marginLeft: '6px' }}>Contains a special character</span>
</Typography>
<Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: passwordChecks.number ? 'green' : 'gray' }}>
                {passwordChecks.number ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" sx={{ color: 'gray' }} />}
<span style={{ marginLeft: '6px' }}>Contains a number</span>
</Typography>
</Box>
 
            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              fullWidth
              required
              margin="normal"
              onChange={handleChange}
              InputProps={{
                endAdornment: (
<InputAdornment position="end">
<IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
>
                      {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
</IconButton>
</InputAdornment>
                ),
              }}
            />
 
            {error && (
<Typography color="error" variant="body2" sx={{ mt: 1 }}>
                {error}
</Typography>
            )}
<Button
              ref={registerBtnRef}
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, borderRadius: '25px', fontWeight: 'bold' }}
>
              Register
</Button>
</form>
<Box mt={2} textAlign="center">
<Typography variant="body2">
              Already registered?{' '}
<Link href="/login" underline="hover">
                Login here
</Link>
</Typography>
</Box>
</Paper>
</Box>
</Box>
  );
};
 
export default Register;