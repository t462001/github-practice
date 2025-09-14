import React, { useState, useEffect } from 'react';
import { Paper, Typography, Box, TextField, Button, List, ListItem, ListItemText, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const IdeasAndThoughts = () => {
  const [ideas, setIdeas] = useState(() => {
    try {
      const raw = localStorage.getItem('ideas');
      return raw ? JSON.parse(raw) : [{ id: 1, text: 'Start a daily writing habit' }];
    } catch (e) {
      return [{ id: 1, text: 'Start a daily writing habit' }];
    }
  });
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('ideas', JSON.stringify(ideas));
    } catch (e) {
      console.error('Failed to persist ideas', e);
    }
  }, [ideas]);

  const addIdea = () => {
    if (!input.trim()) return;
    setIdeas([...ideas, { id: Date.now(), text: input }]);
    setInput('');
  };

  const deleteIdea = (id) => setIdeas(ideas.filter(i => i.id !== id));

  const filtered = ideas.filter(i => i.text.toLowerCase().includes(query.toLowerCase()));

  return (
    <Paper sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6">Ideas & Thoughts</Typography>
      <Box sx={{ display: 'flex', gap: 1, my: 1 }}>
        <TextField size="small" fullWidth placeholder="Search ideas" value={query} onChange={(e) => setQuery(e.target.value)} />
      </Box>
      <List sx={{ flexGrow: 1, overflow: 'auto' }}>
        {filtered.map((idea) => (
          <ListItem key={idea.id} secondaryAction={<IconButton edge="end" onClick={() => deleteIdea(idea.id)}><DeleteIcon /></IconButton>}>
            <ListItemText primary={idea.text} />
          </ListItem>
        ))}
      </List>
      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
        <TextField size="small" fullWidth placeholder="New idea" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addIdea()} />
        <Button variant="contained" onClick={addIdea}>Add</Button>
      </Box>
    </Paper>
  );
};

export default IdeasAndThoughts;
