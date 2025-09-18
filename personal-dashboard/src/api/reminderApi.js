import axios from 'axios';

const API_URL = '/api/reminders';

export const getReminders = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addReminder = async (reminder) => {
  const response = await axios.post(API_URL, reminder);
  return response.data;
};

export const updateReminder = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteReminder = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const toggleReminder = async (id) => {
    const response = await axios.patch(`${API_URL}/${id}/complete`);
    return response.data;
}
