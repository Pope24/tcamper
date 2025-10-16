// src/pages/Booking/CamperChoice/CamperChoice.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CamperChoice.css";
import { useBooking } from "../../../context/BookingContext";
import api from "../../../api/api";

// Mock danh sách camper (fallback khi API lỗi hoặc chưa có DB)
const mockCampers = [
    {
        id: "c1",
        name: "Nguyễn Thành Tùng",
        avatar: "/sontung.png",
        jobs: 218,
        successRate: 92.8,
        rating: 4.8,
        fee: 500000,
    },
    {
        id: "c2",
        name: "Lê Phước Thịnh",
        avatar: "/campers/c2.jpg",
        jobs: 197,
        successRate: 91.8,
        rating: 4.7,
        fee: 500000,
    },
    {
        id: "c3",
        name: "Phạm Trung Hiếu",
        avatar: "/campers/c3.jpg",
        jobs: 180,
        successRate: 90.8,
        rating: 4.7,
        fee: 500000,
    },
    {
        id: "c4",
        name: "Vũ Hoàng Long",
        avatar: "/campers/c4.jpg",
        jobs: 180,
        successRate: 90.8,
        rating: 4.6,
        fee: 500000,
    },
    {
        id: "c5",
        name: "Trương Thùy Linh",
        avatar: "/campers/c5.jpg",
        jobs: 180,
        successRate: 90.8,
        rating: 4.6,
        fee: 500000,
    },
    {
        id: "c6",
        name: "Dương Hương Trà",
        avatar: "/campers/c6.jpg",
        jobs: 180,
        successRate: 90.8,
        rating: 4.6,
        fee: 500000,
    },
];

export default function CamperChoice() {
    const nav = useNavigate();
    const { camper, setCamper } = useBooking();
    const [campers, setCampers] = useState([]);
    const [selected, setSelected] = useState(camper?.id || null);

    // gọi API lấy danh sách camper
    useEffect(() => {
        api.get("/user/campers")
            .then((res) => {
                console.log("✅ API campers:", res.data);
                setCampers(res.data);
            })
            .catch((err) => {
                console.warn("⚠️ API lỗi, dùng mockCampers:", err.message);
                setCampers(mockCampers);
            });
    }, []);

    const choose = (c) => {
        setSelected(c.id);
        console.log(c);
        setCamper(c); // lưu vào context
    };

    const continueNext = () => {
        if (!selected) return;
        nav("/booking/camp-request"); // bước tiếp theo
    };

    return (
        <main className="booking camper-page">
            {/* Header bước (breadcrumb) */}
            <section className="step-header">
                <h1 className="page-title">Chọn camper</h1>
                <p className="page-subtitle">
                    Vui lòng đọc kĩ thông tin camper trước khi tạo yêu cầu camp
                </p>
                <ol className="steps">
                    <li className="step done">Chọn vé</li>
                    <li className="step done">Điền thông tin</li>
                    <li className="step current">Chọn Camper</li>
                    <li className="step">Thanh toán</li>
                </ol>
            </section>

            {/* Lưới card camper */}
            <section className="camper-grid">
                {campers.map((c) => (
                    <article
                        className={`camper-card ${selected === c.id ? "active" : ""}`}
                        key={c.id}
                    >
                        <div className="camper-media">
                            <img src={c.avatar} alt={c.name} loading="lazy" />
                        </div>

                        <div className="camper-body">
                            {/* Header: Tên + bookmark */}
                            <div className="camper-header">
                                <h3 className="camper-name">{c.displayName}</h3>
                                <span className="bookmark">🔖</span>
                            </div>

                            {/* Meta info: lượt camp + rating cùng dòng */}
                            <ul className="camper-meta">
                                <li>
                                    Lượt camp {c.metadata.timeCamp}
                                    <span className="camper-rating">★ {c.metadata.rating}</span>
                                </li>
                                <li>Tỉ lệ thành công {c.metadata.rate}%</li>
                            </ul>

                            <div className="camper-fee">
                                Phí dịch vụ <b>{c.metadata.fee.toLocaleString("vi-VN")} VND</b>
                            </div>

                            <div className="camper-actions">
                                <button
                                    type="button"
                                    className="btn-outline"
                                    onClick={() =>
                                        alert(`Thông tin người dùng: ${c.name}`)
                                    }
                                >
                                    Thông tin người dùng
                                </button>
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() => choose(c)}
                                >
                                    {selected === c.id ? "Đã chọn" : "Chọn Camper"}
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </section>

            {/* Thanh hành động dưới (quay lại/tiếp tục) */}
            <section className="camper-actions-bar">
                <Link to="/booking/info" className="btn-secondary">
                    Quay lại
                </Link>
                <button
                    className="btn-primary"
                    onClick={continueNext}
                    disabled={!selected}
                >
                    Tiếp tục
                </button>
            </section>
        </main>
    );
}
