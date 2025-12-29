import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const client = axios.create({
  baseURL: `${API_URL}/api`
});

const authHeader = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export const loginRequest = async (data) => {
  const res = await client.post("/auth/login", data);
  return res.data;
};

export const registerRequest = async (data) => {
  const res = await client.post("/auth/register", data);
  return res.data;
};

export const getProfile = async (token) => {
  const res = await client.get("/auth/me", authHeader(token));
  return res.data;
};

export const fetchProjects = async (token) => {
  const res = await client.get("/projects", authHeader(token));
  return res.data;
};

export const fetchProject = async (token, id) => {
  const res = await client.get(`/projects/${id}`, authHeader(token));
  return res.data;
};

export const createProject = async (token, data) => {
  const res = await client.post("/projects", data, authHeader(token));
  return res.data;
};

export const updateProject = async (token, id, data) => {
  const res = await client.put(`/projects/${id}`, data, authHeader(token));
  return res.data;
};

export const deleteProject = async (token, id) => {
  const res = await client.delete(`/projects/${id}`, authHeader(token));
  return res.data;
};

export const fetchTasks = async (token, projectId) => {
  const res = await client.get(`/projects/${projectId}/tasks`, authHeader(token));
  return res.data;
};

export const createTask = async (token, projectId, data) => {
  const res = await client.post(
    `/projects/${projectId}/tasks`,
    data,
    authHeader(token)
  );
  return res.data;
};

export const updateTask = async (token, taskId, data) => {
  const res = await client.put(`/tasks/${taskId}`, data, authHeader(token));
  return res.data;
};

export const deleteTask = async (token, taskId) => {
  const res = await client.delete(`/tasks/${taskId}`, authHeader(token));
  return res.data;
};
