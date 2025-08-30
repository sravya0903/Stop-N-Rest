import React, { useState } from 'react';
import {
  Button,
  Box,
  Typography,
  Paper,
  Backdrop,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  TextField
} from '@mui/material';
import { SnackbarProvider, useSnackbar } from 'notistack';
import Confetti from 'react-confetti';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useLocation, useNavigate } from 'react-router-dom';
 
const PaymentContent = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [paid, setPaid] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [method, setMethod] = useState('upi');
  const [cardType, setCardType] = useState(''); // 'credit' or 'debit'
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    nameOnCard: '',
    expiry: '',
    cvv: ''
  });
 
  const [errors, setErrors] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount } = location.state || { totalAmount: 0 };
 
  const handlePayNow = () => {
    const validationErrors = {};
 
    if (method === 'card') {
      if (!/^\d{16}$/.test(cardDetails.cardNumber)) {
        validationErrors.cardNumber = 'Card number must be 16 digits';
      }
 
      if (!cardDetails.nameOnCard.trim()) {
        validationErrors.nameOnCard = 'Name is required';
      }
 
      if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) {
        validationErrors.expiry = 'Expiry must be in MM/YY format';
      }
 
      if (!/^\d{3}$/.test(cardDetails.cvv)) {
        validationErrors.cvv = 'CVV must be 3 digits';
      }
    }
 
    setErrors(validationErrors);
 
    if (Object.keys(validationErrors).length === 0) {
      setConfirmOpen(true);
    }
  };
 
  const handleConfirm = () => {
    setConfirmOpen(false);
    setPaid(true);
    enqueueSnackbar('Booked Successfully!', {
      variant: 'success',
      anchorOrigin: { vertical: 'top', horizontal: 'center' },
    });
 
    setTimeout(() => {
      setPaid(false);
      navigate('/mybookings');
    }, 4000);
  };
 
  const handleChange = (e) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };
 
  const selectCardMethod = (type) => {
    setMethod('card');
    setCardType(type); // 'credit' or 'debit'
  };
 
  return (
<>
<Box display="flex" justifyContent="center" alignItems="center" height="100vh" bgcolor="#f9f9f9">
<Box width="60%" p={4}>
<Typography variant="h5" gutterBottom>Payment Options</Typography>
 
          <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
<Typography variant="subtitle1">Recommended</Typography>
<Box display="flex" gap={2} mt={1}>
<Button variant="outlined" onClick={() => setMethod('upi')}>UPI</Button>
<Button variant="outlined" onClick={() => selectCardMethod('credit')}>Credit Card</Button>
<Button variant="outlined" onClick={() => selectCardMethod('debit')}>Debit Card</Button>
</Box>
</Paper>
 
          {method === 'upi' ? (
<Paper elevation={2} sx={{ p: 2 }}>
<Typography variant="subtitle1">UPI QR</Typography>
<Box mt={2}>
<img
                  src="https://api.qrserver.com/v1/create-qr-code/?data=upi://pay&size=150x150"
                  alt="Fake QR Code"
                />
<Typography variant="body2" mt={1}>
                  Scan this QR using any UPI app
</Typography>
</Box>
</Paper>
          ) : (
<Paper elevation={2} sx={{ p: 2 }}>
<Typography variant="subtitle1">{cardType === 'credit' ? 'Credit Card' : 'Debit Card'} Details</Typography>
<Box mt={2} display="flex" flexDirection="column" gap={2}>
<TextField
                  label="Card Number"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleChange}
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber}
                  fullWidth
                />
<TextField
                  label="Name on Card"
                  name="nameOnCard"
                  value={cardDetails.nameOnCard}
                  onChange={handleChange}
                  error={!!errors.nameOnCard}
                  helperText={errors.nameOnCard}
                  fullWidth
                />
<Box display="flex" gap={2}>
<TextField
                    label="Expiry (MM/YY)"
                    name="expiry"
                    value={cardDetails.expiry}
                    onChange={handleChange}
                    error={!!errors.expiry}
                    helperText={errors.expiry}
                  />
<TextField
                    label="CVV"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleChange}
                    error={!!errors.cvv}
                    helperText={errors.cvv}
                  />
</Box>
</Box>
</Paper>
          )}
 
          <Box mt={4}>
<Button variant="contained" color="primary" onClick={handlePayNow}>
              Pay ₹{totalAmount}
</Button>
</Box>
</Box>
 
        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
<DialogTitle>Confirm Payment</DialogTitle>
<DialogContent>
<Typography>Are you sure you want to proceed with the payment of ₹{totalAmount}?</Typography>
</DialogContent>
<DialogActions>
<Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
<Button onClick={handleConfirm} variant="contained" color="primary">Confirm</Button>
</DialogActions>
</Dialog>
 
        <Backdrop open={paid} sx={{ zIndex: 9999, color: '#fff', flexDirection: 'column' }}>
<Confetti width={window.innerWidth} height={window.innerHeight} />
<Card sx={{ minWidth: 300, textAlign: 'center', p: 3 }}>
<CardContent>
<CheckCircleOutlineIcon sx={{ fontSize: 60, color: 'green' }} />
<Typography variant="h5" sx={{ mt: 2 }}>Payment Successful</Typography>
</CardContent>
</Card>
</Backdrop>
</Box>
</>
  );
};
 
const Payment = () => (
<SnackbarProvider maxSnack={3}>
<PaymentContent />
</SnackbarProvider>
);
 
export default Payment;