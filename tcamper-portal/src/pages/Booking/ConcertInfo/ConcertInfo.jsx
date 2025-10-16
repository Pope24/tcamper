// src/pages/ConcertInfo/ConcertInfo.jsx
import "./ConcertInfo.css";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../../../api/config";
import { useBooking } from "../../../context/BookingContext";


// format tiền
const vnd = (price) =>
    new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(price);

export default function ConcertInfo() {
    const { id } = useParams();
    const navigate = useNavigate();

    const {setConcertChosen} = useBooking();

    const [concert, setConcert] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`${API_BASE_URL}/concert/${id}`)
            .then((res) => {
                console.log("✅ API Concert Info:", res.data);
                setConcert(res.data);
            })
            .catch((err) => {
                console.warn("⚠️ API lỗi, fallback mock data:", err.message);
                // Mock data tạm khi BE chưa có DB
                setConcert({
                    id,
                    title: "Concert Demo",
                    date: "2025-12-01",
                    time: "19:30",
                    location: "Hà Nội",
                    priceFrom: 500000,
                    banner: "/Bannerconcept.png",
                    cover: "/Concept.jpg",
                    programIntro: "Đây là concert demo để test UI.",
                    schedule: {
                        dateTime: "19:30 ngày 01 tháng 12 năm 2025",
                        place: "Sân vận động Mỹ Đình",
                    },
                    tickets: [
                        { tier: "VIP", price: "1.500.000", benefit: "Quà tặng đặc biệt" },
                        { tier: "Standard", price: "500.000", benefit: "Lightstick" },
                    ],
                    organizer: {
                        name: "Tcamper Team",
                        logo: "/logo.png",
                    },
                    terms: [
                        "Vé chỉ bán qua hệ thống chính thức.",
                        "Không hoàn/hủy vé.",
                    ],
                    related: [],
                });
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Đang tải dữ liệu...</p>;
    if (!concert) return <p>Không tìm thấy concert</p>;

    return (
        <div className="concert-page">
            {/* Ticket layout */}
            <section className="concert-ticket">
                <span></span>
                <div className="ticket-left">
                    <img src={concert.imageUrl} alt={concert.title} />
                </div>
                <div className="ticket-right">
                    <h2>{concert.title}</h2>
                    <p>Mở bán {new Date(concert.openTime).toLocaleDateString("vi-VN", {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                    })}</p>
                    {concert.time && <p>⏰ {concert.time}</p>}
                    <p>📍 {concert.address}</p>
                    <p className="ticket-price">
                        Giá từ:{" "}
                        {Math.min(...concert.tickets.map(t => t.price)).toLocaleString("vi-VN")}
                    </p>

                    <button
                        className="ticket-btn"
                        onClick={() => {
                            setConcertChosen(concert);
                            navigate(`/booking/seat-selection/${concert.id}`);
                        }}
                    >
                        Mua vé ngay
                    </button>
                </div>
            </section>

            <div className="concert-details">
                {/* Giới thiệu */}
                <section className="concert-section intro">
                    <h3>Giới thiệu concert</h3>
                    <div className="concert-banner">
                        <img src={concert.imageUrl} alt={concert.title} />
                    </div>
                    <div className="concert-subsection">
                        <h4>GIỚI THIỆU VỀ CHƯƠNG TRÌNH</h4>
                        <p>{concert.description}</p>
                    </div>
                    <div className="concert-subsection">
                        <h4>THỜI GIAN & ĐỊA ĐIỂM</h4>
                        <p>Thời gian: {new Date(concert.eventOpenTime).toLocaleDateString("vi-VN", {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                    })}</p>
                        <p>Địa điểm: {concert.address}</p>
                    </div>
                </section>

                {/* Benefit */}
                <section className="concert-section">
                    <h3>Benefit</h3>
                    <table className="ticket-table">
                        <thead>
                            <tr>
                                <th>Loại vé</th>
                                <th>Giá vé</th>
                                <th>Hạng vé</th>
                            </tr>
                        </thead>
                        <tbody>
                            {concert.tickets?.slice()
                                .sort((a, b) => a.price - b.price)
                                .map((t, i) => (
                                    <tr key={i}>
                                        <td>{t.nameSeat}</td>
                                        <td>{t.price.toLocaleString("vi-VN")}</td>
                                        <td>{t.typeSeatName}</td>
                                    </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* Điều khoản */}
                <section className="concert-section terms">
                    <h3>Điều kiện & Điều khoản</h3>
                    {concert.regulations?.map((term) => (
                        <p key={term.regulation}>
                            {term.regulation}/ {term.description}
                        </p>
                    ))}
                </section>
            </div>

            {/* Ban tổ chức */}
            {/* <section className="organizer-section">
                <h3>Ban tổ chức</h3>
                <div className="organizer-content">
                    <img src={concert.organizer?.logo} alt={concert.organizer?.name} />
                    <p>{concert.organizer}</p>
                </div>
            </section> */}
        </div>
    );
}
