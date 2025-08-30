import React, { useState } from 'react';
import {
  Box,
  Paper,
  Container,
  Typography,
  TextField,
  Button,
  Link,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
  sessionStorage.clear();
  const navigate   = useNavigate();
  const location   = useLocation();
  const { login }  = useAuth();

  const from = location.state?.from?.pathname || null;

  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [showPassword, setShowPass]   = useState(false);   

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userInfo = await authService.login({ email, password });
      const token = localStorage.getItem('accessToken');
      login(userInfo, token);

      const navigateToNext = () => {
        if (from) return navigate(from, { replace: true });
        if (userInfo.role === 'owner') return navigate('/ownerdashboard');
        if (userInfo.role === 'guest') return navigate('/guestdashboard');
        navigate('/');
      };

      toast.success('Login successful', {
        position: 'top-right',
        autoClose: 3000,
        onClose: navigateToNext,
      });
    } catch (err) {
      const msg =
        err.response?.status === 403
          ? 'Invalid email or password'
          : 'Login failed';
      toast.error(msg, { position: 'top-right', autoClose: 3000 });
    }
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <ToastContainer />

      {/* Back Arrow */}
      <IconButton
        component={RouterLink}
        to="/"
        sx={{ position: 'absolute', top: 20, left: 20, zIndex: 2, color: 'white' }}
      >
        <ArrowBackIcon fontSize="large" />
      </IconButton>

      {/* Foreground Content */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '100vh',
        }}
      >
        {/* Animated Theme Text */}
        <Box sx={{ pl: 4, maxWidth: '40%' }}>
          <motion.div initial={{ x: -200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
            <Typography variant="h1" sx={{ color: '#212121', fontWeight: 'bold', mb: 4 }}>
              Stay.
            </Typography>
          </motion.div>
          <motion.div initial={{ x: -200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
            <Typography variant="h1" sx={{ color: '#f44336', fontWeight: 'bold', mb: 4 }}>
              Host.
            </Typography>
          </motion.div>
          <motion.div initial={{ x: -200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.0, duration: 0.8 }}>
            <Typography variant="h1" sx={{ color: '#ba000d', fontWeight: 'bold' }}>
              Thrive.
            </Typography>
          </motion.div>
        </Box>

        {/* Login Form */}
        <Paper
          elevation={8}
          sx={{
            p: 4,
            width: '100%',
            maxWidth: '450px',
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 4,
            boxShadow: '0 8px 40px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Typography variant="h5" align="center" gutterBottom>
            Login to Stop-N-Rest
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              required
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass((v) => !v)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{
                mt: 3,
                borderRadius: '25px',
                px: 4,
                py: 1,
                fontWeight: 'bold',
                fontSize: '0.9rem',
                width: '200px',
                mx: 'auto',
                display: 'block',
              }}
            >
              Login
            </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Not registered yet?{' '}
            <Link component={RouterLink} to="/register" underline="hover">
              Register
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
