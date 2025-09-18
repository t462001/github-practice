import axios from 'axios';

const API_URL = '/api/projects';

export const getProjects = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addProject = async (project) => {
  const response = await axios.post(API_URL, project);
  return response.data;
};

export const updateProject = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteProject = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const addTask = async (id, task) => {
    const response = await axios.post(`${API_URL}/${id}/tasks`, task);
    return response.data;
}

export const updateTask = async (projectId, taskId, updates) => {
    const response = await axios.patch(`${API_URL}/${projectId}/tasks/${taskId}`, updates);
    return response.data;
}
