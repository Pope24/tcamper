// src/pages/Booking/Success/Success.jsx
import { Link, useNavigate } from "react-router-dom";
import "./Success.css";
const MOCK_RECOS = [
    {
        id: "r1",
        title: "[HÀ NỘI] XOAY TRÒN CONCERT - HOÀNG DŨNG",
        city: "Hà Nội",
        date: "02 Tháng 8, 2025",
        priceFrom: 1299000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
    {
        id: "r2",
        title: "[TP.HCM] ĐẠI NHẠC HỘP GIAO HƯỞNG - SYMPHONIC ANIME",
        city: "TP. HCM",
        date: "08 Tháng 8, 2025",
        priceFrom: 1300000,
        cover: "/Concept.jpg",
        tag: "Nghệ thuật",
    },
    {
        id: "r3",
        title: "[THÁI LAN] BORN PINK WORLD TOUR - BLACKPINK",
        city: "Bangkok",
        date: "12 Tháng 8, 2025",
        priceFrom: 2466000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
    {
        id: "r4",
        title: "[NHẬT] UBERMENSCH WORLD TOUR - ORGÆON",
        city: "Tokyo",
        date: "18 Tháng 8, 2025",
        priceFrom: 3600000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
    {
        id: "r5",
        title: "[HÀ NỘI] THE DREAM SHOW 2 - NCT",
        city: "Hà Nội",
        date: "20 Tháng 8, 2025",
        priceFrom: 2289000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
    {
        id: "r6",
        title: "[BERLIN] SHOW WHAT I HAVE WORLD TOUR - IVE",
        city: "Berlin",
        date: "21 Tháng 8, 2025",
        priceFrom: 3299000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
    {
        id: "r7",
        title: "[TP.HCM] FASHION RHYTHM - THE BEST OF SHOW",
        city: "TP. HCM",
        date: "25 Tháng 8, 2025",
        priceFrom: 2299000,
        cover: "/Concept.jpg",
        tag: "Fan Meeting",
    },
    {
        id: "r8",
        title: "[HẢI PHÒNG] FASHION RHYTHM - THE BEST OF SHOW",
        city: "Hải Phòng",
        date: "18 Tháng 8, 2025",
        priceFrom: 2289000,
        cover: "/Concept.jpg",
        tag: "Liveshow",
    },
];

const vnd = (n) => (Number(n) || 0).toLocaleString("vi-VN") + "VND";

export default function Success() {
    const nav = useNavigate();

    return (
        <main className="booking success-page">
            {/* Hero thành công */}
            <section className="success-hero">
                <div className="hero-inner">
                    <div className="hero-icon">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="ticket-icon"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z"
                            />
                        </svg>
                    </div>

                    <h1 className="hero-title">Thanh toán thành công</h1>
                    <p className="hero-subtitle">
                        Cảm ơn bạn đã sử dụng dịch vụ của TCamper!
                    </p>

                    <div className="hero-actions">
                        <Link to="/account/orders" className="btn-outline">
                            Theo dõi đơn hàng
                        </Link>
                        <button
                            className="btn-primary"
                            onClick={() => nav("/messages/camper")}
                        >
                            Liên hệ với Camper
                        </button>
                    </div>
                </div>
            </section>


            {/* Gợi ý khám phá thêm */}
            <section className="recos-section">
                <div className="recos-head">
                    <h2>Khám phá thêm concert khác</h2>
                    <Link to="/explore" className="link">Xem tất cả</Link>
                </div>

                <div className="recos-grid">
                    {MOCK_RECOS.map((it) => (
                        <article key={it.id} className="reco-card">
                            <div className="reco-cover">
                                {/* Đặt ảnh ở /public/recos/... hoặc thay bằng placeholder */}
                                <img src={it.cover || "/placeholder.jpg"} alt={it.title} loading="lazy" />
                                <span className="reco-tag">{it.tag}</span>
                            </div>

                            <div className="reco-body">
                                <h3 className="reco-title">{it.title}</h3>
                                <div className="reco-meta">
                                    <span className="reco-city">{it.city}</span>
                                    <span className="reco-date">{it.date}</span>
                                </div>
                                <div className="reco-price">Từ {vnd(it.priceFrom)}</div>

                                <div className="reco-actions">
                                    <Link to={`/events/${it.id}`} className="btn-secondary">Xem chi tiết</Link>
                                    <button className="btn-primary" onClick={() => nav(`/booking/seat-selection?event=${it.id}`)}>
                                        Đặt vé
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
