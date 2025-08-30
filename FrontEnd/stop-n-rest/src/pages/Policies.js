import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Fade,
} from '@mui/material';
import PolicyIcon from '@mui/icons-material/Policy';
import GavelIcon from '@mui/icons-material/Gavel';
import GuestAppBar from '../components/GuestAppBar';
 
const guestPolicies = [
  "Guests must present a valid government-issued ID during check-in.",
  "No smoking is allowed inside the premises.",
  "Pets are only allowed in pet-friendly listings as specified by the host.",
  "Noise levels must be kept minimal after 10 PM to respect other guests and neighbors.",
  "Any damage caused to property or furnishings will be charged to the guest.",
  "Cancellations must be made at least 24 hours prior to check-in time.",
  "Check-in starts at 11 AM; guests must check out by 11 PM on the day of departure.",
  "Guests must not engage in illegal activities during their stay.",
  "Guests must comply with any specific property rules set by the host.",
];
 
const Policies = () => {
  return (
<>
<GuestAppBar />
<Box
        sx={{
          minHeight: '100vh',
          py: 6,
          backgroundColor: '#f0f4f8',
        }}
>
<Container maxWidth="md">
<Fade in timeout={600}>
<Paper
              elevation={6}
              sx={{
                p: 5,
                borderRadius: 5,
                background: 'linear-gradient(to bottom right, #ffffff, #f9fcff)',
                boxShadow: '0 6px 24px rgba(0, 0, 0, 0.1)',
              }}
>
<Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 4,
                  gap: 2,
                }}
>
<GavelIcon sx={{ fontSize: 40, color: '#1976d2' }} />
<Typography
                  variant="h4"
                  sx={{
                    fontWeight: 'bold',
                    color: '#1a237e',
                  }}
>
                  Guest Policies
</Typography>
</Box>
 
              <Typography
                variant="subtitle1"
                align="center"
                color="textSecondary"
                sx={{ mb: 5 }}
>
                To ensure a smooth and respectful experience, all guests are required to follow these platform-wide policies:
</Typography>
 
              <List>
                {guestPolicies.map((policy, index) => (
<ListItem
                    key={index}
                    sx={{
                      backgroundColor: '#f9fbfc',
                      borderLeft: '5px solid #1976d2',
                      borderRadius: 2,
                      mb: 2,
                      py: 2,
                      px: 2,
                      transition: 'background-color 0.3s ease',
                      '&:hover': {
                        backgroundColor: '#e3f2fd',
                      },
                    }}
>
<ListItemIcon>
<PolicyIcon sx={{ color: '#1976d2' }} />
</ListItemIcon>
<ListItemText
                      primaryTypographyProps={{
                        fontSize: '1rem',
                        color: '#333',
                      }}
                      primary={`${policy}`}
                    />
</ListItem>
                ))}
</List>
</Paper>
</Fade>
</Container>
</Box>
<footer
          style={{
            backgroundColor: "#1a237e",
            color: "#fff",
            textAlign: "center",
            padding: "15px 0",
            fontSize: "16px",
            boxShadow: "0 -2px 5px rgba(0,0,0,0.3)",
          }}
>
          © 2025 Stop N Rest. All rights reserved.
</footer>
</>
  );
};
 
export default Policies;