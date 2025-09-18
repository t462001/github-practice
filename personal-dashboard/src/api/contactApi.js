import axios from 'axios';

const API_URL = '/api/contacts';

export const getContacts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addContact = async (contact) => {
  const response = await axios.post(API_URL, contact);
  return response.data;
};

export const updateContact = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteContact = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const addInteraction = async (id, interaction) => {
    const response = await axios.post(`${API_URL}/${id}/interactions`, interaction);
    return response.data;
}
