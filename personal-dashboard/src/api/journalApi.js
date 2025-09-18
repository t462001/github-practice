import axios from 'axios';

const API_URL = '/api/journal';

export const getJournalEntries = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addJournalEntry = async (entry) => {
  const response = await axios.post(API_URL, entry);
  return response.data;
};

export const updateJournalEntry = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteJournalEntry = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
