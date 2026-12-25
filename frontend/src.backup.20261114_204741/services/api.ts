import axios from "axios";
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1",
  timeout: 20000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});
api.interceptors.request.use(config => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("diefi.accessToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
api.interceptors.response.use(r => r, error => {
  const status = error?.response?.status;
  if (status === 429) error.message = "Too many requests. Please wait and try again.";
  else if (status === 401) error.message = error?.response?.data?.message || "Your session has expired. Please sign in again.";
  else if (!error?.response) error.message = "Cannot reach the DIEFI API. Check that the backend is running.";
  return Promise.reject(error);
});
