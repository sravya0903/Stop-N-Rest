import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Tooltip,
  Avatar,
} from '@mui/material';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import { useAuth } from '../context/AuthContext';

const linkStyle = {
  px: 2,
  py: 0.5,
  color: '#fff',
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '1.05rem',
  borderRadius: '24px',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: '#fff',
    color: '#000',
    transform: 'scale(1.08)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  },
};

const GuestAppBar = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const [anchorEl,   setAnchorEl]   = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const { user } = useAuth();
  const userInitial = user?.name?.[0]?.toUpperCase() || '';

  const navItems = [
    { title: 'About Us',       link: '/about' },
    { title: 'My Bookings',    link: '/mybookings' },
    { title: 'Policies',       link: '/policies' },
    { title: 'Help & Support', link: '/support' },
  ];

  const handleMenuOpen  = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = (route) => {
    setAnchorEl(null);
    if (route === '/logout') {
      setIsLoggedIn(false);
      navigate('/');
    } else if (route) {
      navigate(route);
    }
  };

  return (
    <AppBar
      position="sticky"                      
      sx={{
        top: 0,
        zIndex: 1200,
        backgroundColor: '#1a237e',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={() => navigate('/guestdashboard')}
        >
          <HotelIcon sx={{ color: 'white', fontSize: 30 }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 'bold',
              color: 'white',
              letterSpacing: '1px',
              transition: 'transform 0.2s ease',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          >
            STOP&nbsp;N&nbsp;REST
          </Typography>
        </Box>

        {/* Links + Avatar */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {navItems.map(({ title, link }) => (
            <Button
              key={link}
              component={Link}
              to={link}
              sx={{
                ...linkStyle,
                ...(location.pathname === link && {
                  backgroundColor: '#fff',
                  color: '#000',
                }),
              }}
            >
              {title}
            </Button>
          ))}

          <Tooltip title="Profile">
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              <Avatar
                sx={{
                  bgcolor: '#fff',
                  color: '#1a237e',
                  width: 30,
                  height: 30,
                  fontWeight: 600,
                }}
              >
                {userInitial || '?'}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Profile Menu */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => handleMenuClose()}>
          <MenuItem onClick={() => handleMenuClose('/wishlist')}>Wishlist</MenuItem>
          <MenuItem onClick={() => handleMenuClose('/myprofile')}>My Profile</MenuItem>
          <MenuItem onClick={() => handleMenuClose(isLoggedIn ? '/logout' : '/login')}>
            {isLoggedIn ? 'Logout' : 'Login'}
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default GuestAppBar;
