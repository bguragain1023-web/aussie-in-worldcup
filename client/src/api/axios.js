import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
});

// attach the saved login token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const loginAPI = async (email, password) => {
  const response = await API.post("/admin/login", { email, password });
  return response.data;
};

export const queryAPI = async (question, history) => {
  const response = await API.post("/query", { question, history });
  return response.data;
};

export const uploadDocs = async (title, type, content) => {
  const response = await API.post("/admin/upload", { title, type, content });
  return response.data;
};

export const getDocuments = async () => {
  const response = await API.get("/admin/documents");
  return response.data;
};
export const deleteDocs = async (id) => {
  const response = await API.delete(`/admin/documents/${id}`);

  return response.data;
};

export const getPublicDocs = async () => {
  try {
    const response = await API.get("/admin/documents/public");
    return response.data;
  } catch (error) {
    console.error("Error fetching docs", error);
  }
};
