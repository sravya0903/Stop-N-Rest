
import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Divider,
} from '@mui/material';


import { useAuth } from '../context/AuthContext';

const MyProfile = () => {
  const { user } = useAuth();              
  const userInitial = user?.name?.[0]?.toUpperCase() || '';

  return (
    <Box
      sx={{
        mt: 6,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        px: 2,
      }}
    >
      {/* Page heading */}
      <Typography
        variant="h4"
        fontWeight={700}
        textAlign="center"
        mb={4}
      >
        Profile
      </Typography>

      {/* Profile Card */}
      <Card
        sx={{
          width: { xs: '100%', sm: 420 },
          boxShadow: '0 4px 18px rgba(0,0,0,0.12)',
          borderRadius: 4,
        }}
      >
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 4,
          }}
        >
          {/* Letter Avatar */}
          <Avatar
            sx={{
              bgcolor: '#1a237e',
              color: '#fff',
              width: 96,
              height: 96,
              fontSize: 40,
              fontWeight: 700,
              mb: 2,
            }}
          >
            {userInitial || '?'}
          </Avatar>

          {/* User name */}
          <Typography variant="h5" fontWeight={600} mb={1}>
            {user?.name || '—'}
          </Typography>

          <Divider sx={{ width: '100%', mb: 2 }} />

          {/* Details */}
          <Box sx={{ alignSelf: 'flex-start', width: '100%' }}>
            <Typography variant="subtitle2" color="textSecondary">
              Email
            </Typography>
            <Typography mb={2}>{user?.email || '—'}</Typography>

            <Typography variant="subtitle2" color="textSecondary">
              Mobile No.
            </Typography>
            <Typography>{user?.mobileNo || '—'}</Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default MyProfile;
