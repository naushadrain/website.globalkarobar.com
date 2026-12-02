"use client"
import axios from "axios";
import { BACKEND_URL } from "../src/constant/constant";


export const publicRequest = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
});

export const privateRequest = axios.create({
  baseURL: BACKEND_URL,
});


privateRequest.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('customer_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);



privateRequest.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined") {
      if (error?.response?.status === 401) {
        localStorage.removeItem("customer_token");
        localStorage.removeItem("fullName");
        localStorage.removeItem("profileImage");

      }
    }

    return Promise.reject(error);
  }
);