import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../stores/auth.store";

export const http = axios.create({
  baseURL: "http://localhost:4000",
  timeout: 15000
});

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const auth = useAuthStore();

  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }

  return config;
});