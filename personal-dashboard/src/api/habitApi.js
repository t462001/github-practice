import axios from 'axios';

const API_URL = '/api/habits';

export const getHabits = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addHabit = async (habit) => {
  const response = await axios.post(API_URL, habit);
  return response.data;
};

export const updateHabit = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteHabit = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const updateHabitProgress = async (id, progress) => {
    const response = await axios.post(`${API_URL}/${id}/progress`, progress);
    return response.data;
}
