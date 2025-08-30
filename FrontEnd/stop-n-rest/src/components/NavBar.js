import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HotelIcon from '@mui/icons-material/Hotel';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();           
  const role = user?.role;                      
  const [anchorEl, setAnchorEl] = useState(null);

  const openMenu = (e) => setAnchorEl(e.currentTarget);
  const closeMenu = () => setAnchorEl(null);


  const letter =
    (user?.name || user?.email || '?').trim().charAt(0).toUpperCase();

    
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
  },
};


  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#1a237e',
        boxShadow: '0px 2px 8px rgba(211, 47, 47, 0.2)',
        px: { xs: 2, sm: 4 },
      }}
    >
      <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
        {/* logo + title */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            edge="start"
            sx={{
              color: '#d32f2f',
              mr: 2,
              display: { xs: 'flex', sm: 'none' },
            }}
          >
            <MenuIcon />
          </IconButton>

          <HotelIcon sx={{ color: 'white', mr: 1, fontSize: '2rem' }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'white',
              fontWeight: 700,
              fontSize: '1.6rem',
              transition: 'color 0.3s ease',
              '&:hover': { color: '#d32f2f' },
            }}
          >
            Stop‑N‑Rest
          </Typography>
        </Box>

        {/* right‑side links */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            gap: 2,
            alignItems: 'center',
          }}
        >
          {/* Public / guest links */}
          
            <>
              <Button
                component={Link}
                to="/addproperty"
                sx={linkStyle}
              >
                Add Property
              </Button>
              <Button component={Link} to="/login" sx={linkStyle}>
                Login
              </Button>
              <Button component={Link} to="/register" sx={linkStyle}>
              Register
              </Button>
            </>
          
        </Box>
      </Toolbar>
    </AppBar>
  );
};


const linkStyle = {
  color: '#d32f2f',
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '1.05rem',
  transition: 'background 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(211, 47, 47, 0.1)',
    borderRadius: '8px',
  },
};

export default Navbar;
