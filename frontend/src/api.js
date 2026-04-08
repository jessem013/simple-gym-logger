import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const loginUser = async (username, password) => {
  const response = await axios.post(`${API_URL}/users/login`, { username, password });
  return response.data;
};

export const getExercises = async (token) => {
  const response = await axios.get(`${API_URL}/exercises`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const deleteLog = async (token, logId) => {
  const response = await axios.delete(`${API_URL}/logs/${logId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createExercise = async (token, exerciseData) => {
  const response = await axios.post(`${API_URL}/exercises`, exerciseData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getLogs = async (token, exerciseId) => {
  const response = await axios.get(`${API_URL}/logs/${exerciseId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const createLog = async (token, exerciseId, logData) => {
  const response = await axios.post(`${API_URL}/logs/${exerciseId}`, logData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};