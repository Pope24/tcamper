// src/pages/Booking/SeatSelection/SeatSelection.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useBooking } from "../../../context/BookingContext";
import "./SeatSelection.css";
import API from "../../../api/api"; // axios instance

// 👉 Mock data fallback
const mockData = {
    concert: {
        name: "XOAY TRÒN CONCERT [HOÀNG DŨNG]",
        datetime: "19:30, 09 tháng 7, 2025",
        location: "Cung Điền Kinh Mỹ Đình",
    },
    stage: { id: "stage", name: "STAGE", isStage: true },
    layout: [
        {
            id: "row-1",
            areas: [
                { id: "s1", name: "XOAY DỌC", type: "STANDING", className: "xoay-doc", price: 1299000 },
                { id: "s2", name: "XOAY TÍT MÙ", type: "STANDING", className: "xoay-titmu left", price: 1999000 },
                { id: "s3", name: "XOAY TÍT MÙ", type: "STANDING", className: "xoay-titmu right", price: 1999000 },
                { id: "s4", name: "XOAY DỌC", type: "STANDING", className: "xoay-doc", price: 1299000 },
            ],
        },
        {
            id: "row-2",
            areas: [
                { id: "s5", name: "XOAY DỌC", type: "STANDING", className: "xoay-doc", price: 1299000 },
                { id: "s6", name: "XOAY XỞ", type: "STANDING", className: "xoay-xo", price: 1599000 },
                { id: "foh", name: "FOH", isFOH: true },
                { id: "s7", name: "XOAY XỞ", type: "STANDING", className: "xoay-xo", price: 1599000 },
                { id: "s8", name: "XOAY DỌC", type: "STANDING", className: "xoay-doc", price: 1299000 },
            ],
        },
        {
            id: "row-3",
            areas: [
                { id: "a1", name: "XOAY NGANG", type: "SEATED", className: "xoay-ngang", price: 1299000 },
                { id: "a2", name: "XOAY CHUYỂN", type: "SEATED", className: "xoay-chuyen", price: 1699000 },
                { id: "a3", name: "XOAY TRÒN", type: "SEATED", className: "xoay-tron", price: 2499000 },
                { id: "a4", name: "XOAY ĐỀU", type: "SEATED", className: "xoay-deu", price: 1999000 },
                { id: "a5", name: "XOAY CHUYỂN", type: "SEATED", className: "xoay-chuyen", price: 1699000 },
                { id: "a6", name: "XOAY NGANG", type: "SEATED", className: "xoay-ngang", price: 1299000 },
            ],
        },
    ],
};

export default function SeatSelection() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { seats, setSeats } = useBooking();

    const [data, setData] = useState(null);

    useEffect(() => {
        API.get(`/concert/${id}/layout`)
            .then((res) => {
                console.log("✅ API Layout:", res.data);
                setData(res.data);
            })
            .catch((err) => {
                console.warn("⚠️ API lỗi, fallback mockData:", err.message);
                setData(mockData);
            });
    }, [id]);

    if (!data) return <p>⏳ Đang tải layout...</p>;

    // toggle chọn ghế
    const toggleSelect = (area) => {
        const exists = seats.find((s) => s.id === area.id);
        if (exists) {
            setSeats(seats.filter((s) => s.id !== area.id));
        } else {
            setSeats([
                ...seats,
                { id: area.id, eventId: id, tier: area.name, qty: 1, price: area.price },
            ]);
        }
    };

    const handleChooseTicket = () => {
        if (!seats.length) {
            alert("Vui lòng chọn ít nhất 1 ghế trước khi tiếp tục!");
            return;
        }
        navigate("/booking/info");
    };

    return (
        <div className="seat-page">
            {/* Stage */}
            <div className="stage">{data.stage?.name}</div>

            {/* Layout */}
            {data.layout.map((row) => (
                <div key={row.id} className={`seat-row ${row.id}`}>
                    {row.areas.map((area) =>
                        area.isFOH ? (
                            <div key={area.id} className="foh">
                                {area.name}
                            </div>
                        ) : (
                            <div
                                key={area.id}
                                className={`area ${area.type.toLowerCase()} ${area.className} ${seats.some((s) => s.id === area.id) ? "selected" : ""
                                    }`}
                                onClick={() => toggleSelect(area)}
                            >
                                <p>[{area.type}]</p>
                                <strong>{area.name}</strong>
                            </div>
                        )
                    )}
                </div>
            ))}

            {/* Pricing */}
            <div className="ticket-pricing">
                <h2>{data.concert?.name}</h2>
                <div className="info-bar">
                    <span>📅 {data.concert?.datetime}</span>
                    <span>📍 {data.concert?.location}</span>
                </div>

                <button className="btn-primary" onClick={handleChooseTicket}>
                    Chọn vé
                </button>
            </div>
        </div>
    );
}
