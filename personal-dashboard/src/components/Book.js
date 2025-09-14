import React, { useState } from 'react';
import {
  Typography,
  Paper,
  Tabs,
  Tab,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Button,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
} from '@mui/icons-material';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

const Book = () => {
  const [tabValue, setTabValue] = useState(0);
  const [books, setBooks] = useState(() => {
    try {
      const raw = localStorage.getItem('books');
      return raw ? JSON.parse(raw) : {
        reading: [{ id: 1, title: 'The Pragmatic Programmer', author: 'Andy Hunt & Dave Thomas' }],
        read: [{ id: 2, title: 'Atomic Habits', author: 'James Clear' }],
        wantToRead: [{ id: 3, title: 'The Three-Body Problem', author: 'Cixin Liu' }],
      };
    } catch (e) {
      return {
        reading: [{ id: 1, title: 'The Pragmatic Programmer', author: 'Andy Hunt & Dave Thomas' }],
        read: [{ id: 2, title: 'Atomic Habits', author: 'James Clear' }],
        wantToRead: [{ id: 3, title: 'The Three-Body Problem', author: 'Cixin Liu' }],
      };
    }
  });
  const [newBook, setNewBook] = useState({ title: '', author: '' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleMenuClick = (event, book) => {
    setAnchorEl(event.currentTarget);
    setSelectedBook(book);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedBook(null);
  };

  const handleDelete = () => {
    const { listName } = findBookList(selectedBook.id);
    if (listName) {
      setBooks((prevBooks) => ({
        ...prevBooks,
        [listName]: prevBooks[listName].filter((b) => b.id !== selectedBook.id),
      }));
    }
    handleMenuClose();
  };

  const findBookList = (bookId) => {
    for (const listName in books) {
      if (books[listName].some((b) => b.id === bookId)) {
        return { listName, list: books[listName] };
      }
    }
    return { listName: null, list: null };
  };

  const handleMove = (newList) => {
    const { listName: currentList } = findBookList(selectedBook.id);
    if (currentList && currentList !== newList) {
      setBooks((prevBooks) => {
        const bookToMove = prevBooks[currentList].find((b) => b.id === selectedBook.id);
        return {
          ...prevBooks,
          [currentList]: prevBooks[currentList].filter((b) => b.id !== selectedBook.id),
          [newList]: [...prevBooks[newList], bookToMove],
        };
      });
    }
    handleMenuClose();
  };

  const handleAddBook = () => {
    if (newBook.title.trim() !== '' && newBook.author.trim() !== '') {
      setBooks((prevBooks) => ({
        ...prevBooks,
        wantToRead: [
          ...prevBooks.wantToRead,
          { id: Date.now(), ...newBook },
        ],
      }));
      setNewBook({ title: '', author: '' });
    }
  };

  React.useEffect(() => {
    try {
      localStorage.setItem('books', JSON.stringify(books));
    } catch (e) {
      console.error('Failed to persist books', e);
    }
  }, [books]);

  const bookLists = {
    0: { name: 'reading', data: books.reading },
    1: { name: 'read', data: books.read },
    2: { name: 'wantToRead', data: books.wantToRead },
  };

  return (
    <Paper sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6">Books</Typography>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="book lists">
          <Tab label={`Reading (${books.reading.length})`} />
          <Tab label={`Read (${books.read.length})`} />
          <Tab label={`Want to Read (${books.wantToRead.length})`} />
        </Tabs>
      </Box>
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        {Object.values(bookLists).map((list, index) => (
          <TabPanel value={tabValue} index={index} key={list.name}>
            <List>
              {list.data.map((book) => (
                <ListItem key={book.id} disablePadding>
                  <ListItemButton>
                    <ListItemText primary={book.title} secondary={book.author} />
                    <IconButton edge="end" onClick={(e) => handleMenuClick(e, book)}>
                      <MoreVertIcon />
                    </IconButton>
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </TabPanel>
        ))}
      </Box>
       <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="subtitle1">Add New Book</Typography>
        <TextField
          label="Title"
          size="small"
          fullWidth
          value={newBook.title}
          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
          sx={{ mb: 1 }}
        />
        <TextField
          label="Author"
          size="small"
          fullWidth
          value={newBook.author}
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
          sx={{ mb: 1 }}
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddBook}
          fullWidth
        >
          Add to "Want to Read"
        </Button>
      </Box>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleMove('reading')}>Move to Reading</MenuItem>
        <MenuItem onClick={() => handleMove('read')}>Move to Read</MenuItem>
        <MenuItem onClick={() => handleMove('wantToRead')}>Move to Want to Read</MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          Delete
        </MenuItem>
      </Menu>
    </Paper>
  );
};

export default Book;
