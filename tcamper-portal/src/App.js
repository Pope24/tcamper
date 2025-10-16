// src/App.jsx
import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routes/AppRouter";
import { BookingProvider } from "./context/BookingContext";
import { setAuth } from "./utils/auth";
import { LoadingProvider, useLoading } from "./context/LoadingContext";
import { injectLoadingHandler } from "./api/api";

function AppWrapper() {
    const { setLoading } = useLoading();

    injectLoadingHandler(setLoading);

    return <RouterProvider router={router} />;
}


export default function App() {
    return (
        <BookingProvider>
            <LoadingProvider>
                <AppWrapper />
            </LoadingProvider>
        </BookingProvider>
    );
}
