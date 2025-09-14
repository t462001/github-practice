import React, { useState } from 'react';
import { Fab, Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box, List, ListItem, ListItemText, Typography } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';

const GlobalAIAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'ai', text: "Hi — how can I help you today?" },
  ]);
  const [input, setInput] = useState('');

  const handleToggle = () => setOpen((s) => !s);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { id: Date.now(), from: 'user', text: input }]);
    setInput('');
    // Mock AI response
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now() + 1, from: 'ai', text: 'Thanks — noted.' }]);
    }, 600);
  };

  return (
    <>
      <Box sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1300 }}>
        <Fab color="primary" aria-label="ai" onClick={handleToggle} size="large">
          <ChatIcon />
        </Fab>
      </Box>

      <Dialog open={open} onClose={handleToggle} fullWidth maxWidth="sm">
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6">AI Assistant</Typography>
            <Button onClick={handleToggle} startIcon={<CloseIcon />}>Close</Button>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <List sx={{ maxHeight: 300, overflow: 'auto' }}>
            {messages.map((m) => (
              <ListItem key={m.id}>
                <ListItemText primary={m.text} secondary={m.from === 'ai' ? 'AI' : 'You'} />
              </ListItem>
            ))}
          </List>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button variant="contained" onClick={handleSend}>Send</Button>
          </Box>
        </DialogContent>
        <DialogActions>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default GlobalAIAssistant;