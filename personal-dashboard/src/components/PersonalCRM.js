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
import { getContacts, addContact, deleteContact } from '../api/contactApi';

const PersonalCRM = () => {
  const [contacts, setContacts] = useState([]);
  const [open, setOpen] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', notes: '' });

  useEffect(() => {
    const fetchContacts = async () => {
      const fetchedContacts = await getContacts();
      setContacts(fetchedContacts);
    };
    fetchContacts();
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewContact({ name: '', notes: '' });
  };

  const handleAddContact = async () => {
    if (newContact.name.trim()) {
      const addedContact = await addContact(newContact);
      setContacts([...contacts, addedContact]);
      handleClose();
    }
  };

  const handleDeleteContact = async (id) => {
    await deleteContact(id);
    setContacts(contacts.filter((contact) => contact._id !== id));
  };

  const formatLastContact = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const lastContactDate = new Date(date);
    const diffDays = Math.floor((now - lastContactDate) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  }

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
          <React.Fragment key={contact._id}>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar>{contact.name.charAt(0).toUpperCase()}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={contact.name}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.primary">
                        {`Last contacted: ${formatLastContact(contact.lastContact)}`}
                      </Typography>
                      {` — ${contact.notes}`}
                    </>
                  }
                />
                <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteContact(contact._id)}>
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
