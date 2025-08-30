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

  Fade

} from '@mui/material';

import GavelIcon from '@mui/icons-material/Gavel';

import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

import OwnerAppBar from './OwnerAppBar';
 
const ownerPolicies = [

  "Property owners must ensure all listings are accurate, including photos, pricing, and amenities.",

  "A 10% commission will be collected by the platform on every confirmed booking.",

  "Property cleanliness and hygiene must be maintained before each guest's check-in.",

  "Owners are responsible for addressing guest complaints and resolving issues promptly.",

  "Properties listed must comply with all local laws, licenses, and safety regulations.",

  "Cancellations initiated by the owner without valid reasons may lead to penalties.",

  "Check-in and check-out instructions must be clearly communicated to guests.",

  "Misleading or fraudulent listings will be removed immediately and may result in account suspension.",

  "Any disputes must be resolved through the platform's support process before taking legal action.",

];
 
const Policies = () => {

  return (
<>
<OwnerAppBar />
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

                  Owner Policies
</Typography>
</Box>
 
              <Typography

                variant="subtitle1"

                align="center"

                color="textSecondary"

                sx={{ mb: 5 }}
>

                Please read and follow these guidelines to maintain quality standards on our platform.
</Typography>
 
              <List>

                {ownerPolicies.map((policy, index) => (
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
<VerifiedUserIcon sx={{ color: '#1976d2' }} />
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

 