import React, { useState, useEffect } from 'react';
import {
  Typography,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Box,
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

const PersonalCRM = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'John Doe', lastContacted: '2 weeks ago', avatar: 'J', notes: 'Met at the tech conference.' },
    { id: 2, name: 'Jane Smith', lastContacted: '1 month ago', avatar: 'S', notes: 'Loves hiking.' },
    { id: 3, name: 'Peter Jones', lastContacted: '3 days ago', avatar: 'P', notes: 'Follow up about the project.' },
  ]);
  
  useEffect(() => {
    try {
      const raw = localStorage.getItem('contacts');
      if (raw) setContacts(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to load contacts from storage', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('contacts', JSON.stringify(contacts));
    } catch (e) {
      console.error('Failed to persist contacts', e);
    }
  }, [contacts]);
  const [open, setOpen] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', notes: '' });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewContact({ name: '', notes: '' });
  };

  const handleAddContact = () => {
    if (newContact.name.trim()) {
      setContacts([
        ...contacts,
        {
          id: Date.now(),
          name: newContact.name,
          notes: newContact.notes,
          lastContacted: 'Just now',
          avatar: newContact.name.charAt(0).toUpperCase(),
        },
      ]);
      handleClose();
    }
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  return (
    <Paper sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="h6">Personal CRM</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          Add
        </Button>
      </Box>
      <List sx={{ flexGrow: 1, overflow: 'auto' }}>
        {contacts.map((contact, index) => (
          <React.Fragment key={contact.id}>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar>{contact.avatar}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={contact.name}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.primary">
                        {`Last contacted: ${contact.lastContacted}`}
                      </Typography>
                      {` — ${contact.notes}`}
                    </>
                  }
                />
                <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteContact(contact.id)}>
                  <DeleteIcon />
                </IconButton>
              </ListItemButton>
            </ListItem>
            {index < contacts.length - 1 && <Divider variant="inset" component="li" />}
          </React.Fragment>
        ))}
      </List>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add New Contact</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Full Name"
            type="text"
            fullWidth
            variant="standard"
            value={newContact.name}
            onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Notes"
            type="text"
            fullWidth
            multiline
            rows={2}
            variant="standard"
            value={newContact.notes}
            onChange={(e) => setNewContact({ ...newContact, notes: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleAddContact}>Add</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default PersonalCRM;
