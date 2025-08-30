import React, { useState, useEffect, useRef } from 'react';
import {
  Fab,
  Box,
  Paper,
  Typography,
  IconButton,
  Button,
  Slide,
  Avatar
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';


const botName = 'Resty';


const steps = {
  start: {
    message: "Hi! I'm your Stop‑N‑Rest assistant. What can I help you with?",
    options: [
      { label: 'Guest FAQs', trigger: 'guest' },
      { label: 'Owner FAQs', trigger: 'owner' },
      { label: 'General', trigger: 'general' }
    ]
  },
  guest: {
    message: 'Choose a guest question:',
    options: [
      { label: 'How to book a hotel?', trigger: 'g1' },
      { label: 'Cancel a booking?', trigger: 'g2' },
      { label: 'how to change check-in?', trigger: 'g3' },
      { label: '⬅ Back', trigger: 'start' }
    ]
  },
  g1: { message: 'Search → pick hotel → click “Book Now”.', options: [{ label: '⬅ Back', trigger: 'guest' }] },
  g2: { message: 'Go to My Bookings → select → Cancel.', options: [{ label: '⬅ Back', trigger: 'guest' }] },
  g3: { message: 'Go to My bookings-> select edit', options: [{ label: '⬅ Back', trigger: 'guest' }] },

  owner: {
    message: 'Choose an owner question:',
    options: [
      { label: 'Register as owner?', trigger: 'o1' },
      { label: 'Add hotel?', trigger: 'o2' },
      { label: 'See bookings?', trigger: 'o3' },
      { label: '⬅ Back', trigger: 'start' }
    ]
  },
  o1: { message: 'Home → Register.', options: [{ label: '⬅ Back', trigger: 'owner' }] },
  o2: { message: 'login->Owner Dashboard → Add Properties.', options: [{ label: '⬅ Back', trigger: 'owner' }] },
  o3: { message: 'Use Guest Bookings page to see them.', options: [{ label: '⬅ Back', trigger: 'owner' }] },

  general: {
    message: 'Choose a general question:',
    options: [
      { label: 'What is Stop‑N‑Rest?', trigger: 'gen1' },
      { label: 'How guests use it?', trigger: 'gen2' },
      { label: 'Is it free?', trigger: 'gen3' },
      { label: '⬅ Back', trigger: 'start' }
    ]
  },
  gen1: { message: 'An app to connect guests with hotels for booking.', options: [{ label: '⬅ Back', trigger: 'general' }] },
  gen2: { message: 'Guests can search, filter, book rooms easily.', options: [{ label: '⬅ Back', trigger: 'general' }] },
  gen3: { message: 'Yes! It’s free to register. Booking charges apply.', options: [{ label: '⬅ Back', trigger: 'general' }] }
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: steps.start.message, step: 'start' }
  ]);
  const chatRef = useRef(null);

  const trigger = (stepName) => {
    const step = steps[stepName];
    setMessages((prev) => [...prev, { from: 'bot', text: step.message, step: stepName }]);
  };

  const handleOptionClick = (option) => {
    setMessages((prev) => [...prev, { from: 'user', text: option.label }]);
    setTimeout(() => trigger(option.trigger), 300);
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <>
      
      <Fab
        onClick={() => setOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 9999,
          bgcolor: '#fff',
          width: 56,
          height: 56,
          boxShadow: 6,
          border: '2px solid #003366',
          '&:hover': { bgcolor: '#f0f0f0' }
        }}
        aria-label={botName}
      >
        <Avatar
          src={`https://api.dicebear.com/7.x/bottts/svg?seed=${botName}`}
          alt="Resty Avatar"
          sx={{ width: 40, height: 40 }}
        />
      </Fab>

      
      {!open && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 35,
            right: 90,
            bgcolor: '#fff',
            color: '#003366',
            px: 1.5,
            py: 0.5,
            borderRadius: 5,
            fontSize: 16,
            boxShadow: 2,
            zIndex: 9999,
            border: '1px solid #003366',
            whiteSpace: 'nowrap'
          }}
        >
          Hey there! Resty at your service
        </Box>
      )}

      
      <Slide direction="up" in={open} mountOnEnter unmountOnExit>
        <Paper
          elevation={6}
          sx={{
            width: 320,
            height: 400,
            position: 'fixed',
            bottom: 90,
            right: 24,
            display: 'flex',
            flexDirection: 'column',
            zIndex: 9999,
            borderRadius: 2
          }}
        >
          <Box
            sx={{
              backgroundColor: '#003366',
              color: '#fff',
              p: 1.5,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <Typography fontWeight="bold">Need Help?</Typography>
            <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Box ref={chatRef} sx={{ flex: 1, p: 1.5, overflowY: 'auto', backgroundColor: '#f5f8fb' }}>
            {messages.map((msg, index) => (
              <Box
                key={index}
                sx={{
                  mb: 1.5,
                  display: 'flex',
                  justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    bgcolor: msg.from === 'user' ? '#e0e0e0' : '#003366',
                    color: msg.from === 'user' ? '#000' : '#fff',
                    borderRadius: 2,
                    maxWidth: '75%'
                  }}
                >
                  {msg.text}
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ p: 1.5, borderTop: '1px solid #ccc', bgcolor: '#fff' }}>
            {(steps[messages.at(-1).step]?.options || []).map((opt, i) => (
              <Button
                key={i}
                onClick={() => handleOptionClick(opt)}
                variant="outlined"
                size="small"
                sx={{ mr: 1, mb: 1 }}
              >
                {opt.label}
              </Button>
            ))}
          </Box>
        </Paper>
      </Slide>
    </>
  );
}