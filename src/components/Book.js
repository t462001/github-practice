import React, { useState, useEffect } from 'react';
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
import { getBooks, addBook, updateBook, deleteBook } from '../api/bookApi';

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
  const [books, setBooks] = useState({ reading: [], read: [], wantToRead: [] });
  const [newBook, setNewBook] = useState({ title: '', author: '' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      const fetchedBooks = await getBooks();
      const reading = fetchedBooks.filter(b => b.status === 'reading');
      const read = fetchedBooks.filter(b => b.status === 'completed');
      const wantToRead = fetchedBooks.filter(b => b.status === 'to-read');
      setBooks({ reading, read, wantToRead });
    };
    fetchBooks();
  }, []);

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

  const handleDelete = async () => {
    await deleteBook(selectedBook._id);
    const { listName } = findBookList(selectedBook._id);
    if (listName) {
      setBooks((prevBooks) => ({
        ...prevBooks,
        [listName]: prevBooks[listName].filter((b) => b._id !== selectedBook._id),
      }));
    }
    handleMenuClose();
  };

  const findBookList = (bookId) => {
    for (const listName in books) {
      if (books[listName].some((b) => b._id === bookId)) {
        return { listName, list: books[listName] };
      }
    }
    return { listName: null, list: null };
  };

  const handleMove = async (newList) => {
    const newStatusMap = {
      reading: 'reading',
      read: 'completed',
      wantToRead: 'to-read',
    };
    const newStatus = newStatusMap[newList];
    const updatedBook = await updateBook(selectedBook._id, { status: newStatus });

    const { listName: currentList } = findBookList(selectedBook._id);
    if (currentList && currentList !== newList) {
      setBooks((prevBooks) => {
        const bookToMove = prevBooks[currentList].find((b) => b._id === selectedBook._id);
        bookToMove.status = newStatus;
        return {
          ...prevBooks,
          [currentList]: prevBooks[currentList].filter((b) => b._id !== selectedBook._id),
          [newList]: [...prevBooks[newList], bookToMove],
        };
      });
    }
    handleMenuClose();
  };

  const handleAddBook = async () => {
    if (newBook.title.trim() !== '' && newBook.author.trim() !== '') {
      const addedBook = await addBook({ ...newBook, status: 'to-read' });
      setBooks((prevBooks) => ({
        ...prevBooks,
        wantToRead: [...prevBooks.wantToRead, addedBook],
      }));
      setNewBook({ title: '', author: '' });
    }
  };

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
                <ListItem key={book._id} disablePadding>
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
