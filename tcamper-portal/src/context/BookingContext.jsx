// src/context/BookingContext.jsx
import { createContext, useContext, useMemo, useState } from "react";

const BookingCtx = createContext(null);

export function BookingProvider({ children }) {
    // SeatSelection → lưu danh sách vé
    const [seats, setSeats] = useState([]); // [{ eventId, tier, qty, price }]

    // InfoForm
    const [info, setInfo] = useState({
        fullName: "",
        email: "",
        phone: "",
        ageRange: "",
        customerCode: "",
    });

    // Các bước sau (camper, camp request, payment, otp)
    const [camper, setCamper] = useState(null);
    const [campRequest, setCampRequest] = useState({
        needTent: false,
        people: 1,
        note: "",
    });
    const [payment, setPayment] = useState({
        method: "",
        amount: 0,
        transactionId: "",
    });
    const [otp, setOtp] = useState({ code: "" });

    // Tổng tiền tính từ tất cả seats
    const total = useMemo(() => {
        if (!seats || seats.length === 0) return 0;
        return seats.reduce(
            (sum, s) => sum + (s.price || 0) * (s.qty || 1),
            0
        );
    }, [seats]);
    
    const [concertChosen, setConcertChosen] = useState(null);

    const value = {
        seats,
        setSeats,
        info,
        setInfo,
        camper,
        setCamper,
        campRequest,
        setCampRequest,
        payment,
        setPayment,
        otp,
        setOtp,
        total,
        concertChosen,
        setConcertChosen
    };

    return (
        <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
    );
}

export function useBooking() {
    const ctx = useContext(BookingCtx);
    if (!ctx)
        throw new Error("useBooking must be used within BookingProvider");
    return ctx;
}
