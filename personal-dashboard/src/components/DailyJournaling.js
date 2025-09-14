import React, { useState } from 'react';
import { Typography, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions, TextField, List, ListItem, ListItemText } from '@mui/material';

const DailyJournaling = () => {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState([
    { id: 1, text: 'Had a productive morning.' },
  ]);
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('journalEntries');
      if (raw) setEntries(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to load journal entries', e);
    }
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem('journalEntries', JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to persist journal entries', e);
    }
  }, [entries]);
  const [input, setInput] = useState('');

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAdd = () => {
    if (input.trim()) {
      setEntries([...entries, { id: Date.now(), text: input }]);
      setInput('');
    }
  };

  return (
    <Box>
      <Typography variant="h6">Daily Journaling</Typography>
      <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
        Your recent journal entries will appear here.
      </Typography>
      <Button variant="outlined" onClick={handleOpen}>View All Entries</Button>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Journal Entries</DialogTitle>
        <DialogContent>
          <List>
            {entries.map((e) => (
              <ListItem key={e.id}>
                <ListItemText primary={e.text} />
              </ListItem>
            ))}
          </List>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Write a new entry..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            sx={{ mt: 2 }}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          <Button variant="contained" onClick={handleAdd}>Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DailyJournaling;