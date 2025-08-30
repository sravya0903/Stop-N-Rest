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

const OwnerAppBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  
  const { user } = useAuth();               
  const userInitial = user?.name?.[0]?.toUpperCase() || '';

  const navItems = [
    { title: 'Add Property', link: '/addproperty' },
    { title: 'View Properties', link: '/viewproperties' },
    { title: 'Guest Bookings', link: '/viewbookings' },
    { title: 'Policies', link: '/ownerpolicies' },
    { title : 'Help & Support' , link : '/ownersupport'}
  ];

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);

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
      position="static"
      sx={{
        backgroundColor: '#1a237e',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={() => navigate('/ownerdashboard')}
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

        {/* Navigation Links + Profile */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {navItems.map(({ title, link }) => (
            <Button
              key={link}
              component={Link}
              to={link}
              sx={{
                ...linkStyle,
                ...(location.pathname === link && { backgroundColor: '#fff', color: '#000' }),
              }}
            >
              {title}
            </Button>
          ))}

          {/* Letter-Avatar profile icon */}
          <Tooltip title="Profile">
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              {userInitial ? (
                <Avatar
                  sx={{
                    bgcolor: '#fff',        
                    color: '#1a237e',       
                    width: 30,
                    height: 30,
                    fontWeight: 600,
                  }}
                >
                  {userInitial}
                </Avatar>
              ) : (
                <Avatar
                  sx={{
                    bgcolor: '#fff',
                    color: '#1a237e',
                    width: 42,
                    height: 42,
                    fontWeight: 700,
                  }}
                >
                  ?
                </Avatar>
              )}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleMenuClose()}
        >
          <MenuItem onClick={() => handleMenuClose('/myprofile')}>My Profile</MenuItem>
          <MenuItem onClick={() => handleMenuClose(isLoggedIn ? '/logout' : '/login')}>
            {isLoggedIn ? 'Logout' : 'Login'}
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default OwnerAppBar;
