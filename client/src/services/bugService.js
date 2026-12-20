import axios from "axios";

// The base URL is taken from the Vite environment variable that points
// to the running Express backend (e.g. http://localhost:5000/api)
const API_BASE = import.meta.env.VITE_API_URL;

// Create a lightweight Axios instance so every call automatically
// uses the correct base URL and we can add interceptors later if needed.
export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---------- Bug API ----------
export const fetchBugs = async () => {
  const response = await api.get("/bugs");
  return response.data; // [{ _id, title, description, priority, status, createdAt, ... }, ...]
};

export const fetchBugStats = async () => {
  const response = await api.get("/bugs/stats");
  return response.data; // { totalBugs, statusCounts: { Open: 5, ... }, priorityCounts: { High: 2, ... } }
};

export const getBugById = async (id) => {
  const response = await api.get(`/bugs/${id}`);
  return response.data; // { _id, title, description, priority, status, ... }
};

export const createBug = async (bugData) => {
  // bugData = { title, description, priority, status }
  const response = await api.post("/bugs", bugData);
  return response.data; // newly created bug document
};

export const updateBug = async (id, bugData) => {
  // bugData may contain only the fields being changed (partial update)
  const response = await api.patch(`/bugs/${id}`, bugData);
  return response.data; // updated bug document
};

export const deleteBug = async (id) => {
  await api.delete(`/bugs/${id}`);
  // the backend returns 204 No Content, so there is no JSON payload
};