import axios from "axios";

const API = axios.create({
  // frontend/src/api/noteApi.js
  baseURL: "http://localhost:8000/api/notes",
});

// Add JWT automatically to every request
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});

export default API;
