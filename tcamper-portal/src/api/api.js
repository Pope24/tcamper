// src/api/api.js
import axios from "axios";
import API_BASE_URL from "./config";
import { useLoading } from "../context/LoadingContext";

// ✅ Instance axios chung
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const injectLoadingHandler = (setLoading) => {
    // Gắn interceptor ngay khi có setLoading
    api.interceptors.request.use((config) => {
        setLoading(true);
        return config;
    });

    api.interceptors.response.use(
        (response) => {
            setTimeout(() => setLoading(false), 3000);
            return response;
        },
        (error) => {
            setTimeout(() => setLoading(false), 3000);
            return Promise.reject(error);
        }
    );
};

export default api;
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
export const getUserById = (id) => api.get(`/user/${id}`);


// =====================
// Booking APIs (ví dụ đã dùng trước đó)
// =====================
export const getBookingByOrdererId = (id) => api.get(`/booking/order/${id}`);
export const getListTicketsByIds = (listIds) => api.post(`/ticket`, listIds);