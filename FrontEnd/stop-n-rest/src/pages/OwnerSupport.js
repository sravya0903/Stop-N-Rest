import React, { useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  Divider,
  Stack,
  Snackbar,
  Alert
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import Footer from '../components/Footer';
import OwnerAppBar from '../components/OwnerAppBar';

const Support = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [toastOpen, setToastOpen] = useState(false);   

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/supportMessages', formData);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      
    } finally {
      setToastOpen(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <>
      <OwnerAppBar />
      <Snackbar
          open={toastOpen}
          autoHideDuration={4000}
          onClose={() => setToastOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert severity="success" sx={{ width: '100%' }}>
            Successfully noted your query. We will get back to you soon.
          </Alert>
        </Snackbar>

      <Box sx={{ minHeight: '100vh', backgroundColor: '#f0f4f8', py: 6 }}>
        <Container maxWidth="sm">
          <Paper elevation={8} sx={{ p: 4, borderRadius: 4, backgroundColor: '#fff' }}>
            <Typography
              variant="h4"
              fontFamily="Allura, cursive"
              fontWeight="bold"
              sx={{ color: '#1a237e' }}     
              align="center"
              gutterBottom
            >
              You can Contact us at
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Stack direction="column" spacing={1} mb={3}>
              <Typography>
                <PhoneIcon sx={{ mr: 1, color: 'text.secondary' }} />
                <strong>Customer Care:</strong> +91 9313931393
              </Typography>
              <Typography>
                <EmailIcon sx={{ mr: 1, color: 'text.secondary' }} />
                <strong>Email:</strong>{' '}
                <a
                  href="mailto:escalations@stopnrest.com"
                  style={{ color: '#1976d2', textDecoration: 'none' }}
                >
                  escalations@stopnrest.com
                </a>
              </Typography>
            </Stack>

            <Typography
              variant="h6"
              align="center"
              fontWeight="bold"
              color="text.secondary"
              mb={3}
            >
              Need help planning your next trip? Our team is here to assist you
            </Typography>

            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Your Name"
                  variant="outlined"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <TextField
                  label="Your Email"
                  variant="outlined"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <TextField
                  label="Type your query here"
                  variant="outlined"
                  name="message"
                  multiline
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Button
                  variant="contained"
                  type="submit"
                  sx={{
                    fontWeight: 'bold',
                    py: 1.5,
                    backgroundColor: '#1a237e',
                    '&:hover': { backgroundColor: '#0f1747' },
                  }}
                >
                  Submit
                </Button>
              </Stack>
            </form>
          </Paper>
        </Container>

       
        
      </Box>

      <Footer/>
    </>
  );
};

export default Support;
