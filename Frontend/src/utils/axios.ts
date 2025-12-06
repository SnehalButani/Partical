import axios, { type AxiosResponse } from "axios";

const API_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export type APISuccessResponse<T = undefined> = {
  error: boolean;
  message: string;
  data: T;
  response: AxiosResponse<T>;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


export default api;
