import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Typography, Container, Box, Paper } from '@mui/material';

const WelcomePage = () => {
  const [journalEntry, setJournalEntry] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    // Here you would typically save the journal entry
    console.log('Journal Entry:', journalEntry);
    navigate('/dashboard');
  };

  return (
    <Container component="main" maxWidth="md">
      <Paper elevation={3} sx={{ marginTop: 8, padding: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h4" sx={{ mb: 2 }}>
          Hi User, how's your day?
        </Typography>
        <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="journal"
            label="Start journaling or ask a question..."
            name="journal"
            multiline
            rows={10}
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default WelcomePage;
