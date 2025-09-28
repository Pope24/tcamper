// src/App.jsx
import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routes/AppRouter";
import { BookingProvider } from "./context/BookingContext";
import { setAuth } from "./utils/auth";

export default function App() {
    useEffect(() => {
        // Nếu chưa có user trong localStorage/sessionStorage thì fake login
        if (!localStorage.getItem("user") && !sessionStorage.getItem("user")) {
            setAuth({
                user: { email: "abc@gmail.com", role: "camper" }, // 👈 đổi thành "buyer" hoặc "camper" để test
                token: "demo-token",
                remember: true,
            });
        }
    }, []);

    return (
        <BookingProvider>
            <RouterProvider router={router} />
        </BookingProvider>
    );
}
