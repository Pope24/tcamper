// src/api/api.js
import axios from "axios";
import API_BASE_URL from "./config";

// ✅ Instance axios chung
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// =====================
// AUTH APIs
// =====================
export const login = (payload) => api.post("/auth/login", payload);

export const register = (payload) => api.post("/auth/register", payload);

export const verifyEmail = (payload) => api.post("/auth/verify-email", payload);

export const changePassword = (payload) =>
    api.post("/auth/change-password", payload);

export const logout = () => api.post("/auth/logout");

// =====================
// CONCERT APIs (ví dụ đã dùng trước đó)
// =====================
export const getConcerts = () => api.get("/concert");

export const getConcertById = (id) => api.get(`/concert/${id}`);

export const getConcertLayout = (id) => api.get(`/concert/${id}/layout`);

export default api;
