import React, { useState, useEffect } from 'react';
import {
  Typography,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { getJournalEntries, addJournalEntry } from '../api/journalApi';

const DailyJournaling = () => {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState([]);
  const [input, setInput] = useState('');
  const [mood, setMood] = useState('neutral');

  useEffect(() => {
    if (open) {
      const fetchEntries = async () => {
        const fetchedEntries = await getJournalEntries();
        setEntries(fetchedEntries);
      };
      fetchEntries();
    }
  }, [open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAdd = async () => {
    if (input.trim()) {
      const newEntry = await addJournalEntry({ content: input, mood });
      setEntries([newEntry, ...entries]);
      setInput('');
      setMood('neutral');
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
              <ListItem key={e._id}>
                <ListItemText primary={e.content} secondary={new Date(e.date).toLocaleDateString()} />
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
          />
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Mood</InputLabel>
            <Select value={mood} label="Mood" onChange={(e) => setMood(e.target.value)}>
              <MenuItem value="great">Great</MenuItem>
              <MenuItem value="good">Good</MenuItem>
              <MenuItem value="neutral">Neutral</MenuItem>
              <MenuItem value="bad">Bad</MenuItem>
              <MenuItem value="terrible">Terrible</MenuItem>
            </Select>
          </FormControl>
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