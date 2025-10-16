import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import "./Homepage.css";

const tabs = [
    { key: "all", label: "Tất cả thể loại" },
    { key: "0", label: "Concert Nội địa" },
    { key: "1", label: "Concert Quốc tế" },
    { key: "2", label: "Fan Meeting" },
];


export default function Homepage() {
    const [tab, setTab] = useState("all");
    const [slide, setSlide] = useState(0);
    const [concerts, setConcerts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

  
    useEffect(() => {
        api
            .get("/concert")
            .then((res) => {
                console.log("✅ Dữ liệu từ BE:", res.data);
                setConcerts(res.data);
            })
            .catch((err) => {
                console.warn("⚠️ API lỗi, dùng mock data:", err.message);
            })
            .finally(() => setLoading(false));
    }, []);

    // Lọc dữ liệu theo tab
    const filtered = useMemo(
        () => (tab === "all" ? concerts : concerts.filter((c) => c.type == tab)),
        [tab, concerts]
    );

    // Banner slide demo
    const banners = [
        { id: 1, img: "/Concept.jpg" },
        { id: 2, img: "/Concept.jpg" },
        { id: 3, img: "/Concept.jpg" },
    ];

    const prev = () => setSlide((s) => (s - 1 + banners.length) % banners.length);
    const next = () => setSlide((s) => (s + 1) % banners.length);

    if (loading) return <p>Đang tải dữ liệu...</p>;

    return (
        <main className="home">
            {/* ===== Banner slider ===== */}
            <section className="banner">
                <div
                    className="banner-track"
                    style={{ transform: `translateX(-${slide * 100}%)` }}
                >
                    {banners.map((b, i) => (
                        <div
                            key={b.id}
                            className={`banner-item ${i === slide ? "active" : ""}`}
                        >
                            <img src={b.img} alt={`Banner ${b.id}`} />
                        </div>
                    ))}
                </div>
                <button className="banner-arrow left" onClick={prev}>
                    ‹
                </button>
                <button className="banner-arrow right" onClick={next}>
                    ›
                </button>
                <div className="banner-dots">
                    {banners.map((_, i) => (
                        <div
                            key={i}
                            className={`dot ${i === slide ? "active" : ""}`}
                            onClick={() => setSlide(i)}
                        />
                    ))}
                </div>
            </section>

            {/* ===== Tabs ===== */}
            <section className="concerts">
                <div className="tabs">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            className={`tab ${tab === t.key ? "active" : ""}`}
                            onClick={() => setTab(t.key)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* Concert cards */}
                <div className="concert-grid">
                    {filtered.map((c) => (
                        <article
                            className="concert-card"
                            key={c.id}
                            onClick={() => navigate(`/concerts/${c.id}`)}
                        >
                            <div className="concert-cover">
                                <img src={c.imageUrl} alt={c.title} />
                            </div>
                            <div className="concert-body">
                                <div className="concert-header">
                                    <h3 className="concert-title">{c.title}</h3>
                                    <p className="price">
                                    Từ {Math.min(...c.tickets.map(t => t.price)).toLocaleString("vi-VN")}₫
                                    </p>
                                </div>
                                <p className="meta">
                                    <span className="date">
                                    {new Date(c.openTime).toLocaleDateString("vi-VN", {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                    </span>
                                </p>
                                </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* ===== Locations ===== */}
            <section className="locations">
                <h2 className="section-title">Gợi ý concert theo địa điểm</h2>
                <div className="location-grid">
                    <div className="location-card">
                        <img className="location-cover" src="/DN.png" alt="Hà Nội" />
                        <span className="location-title">Hà Nội</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/DN.png" alt="TP.HCM" />
                        <span className="location-title">TP. Hồ Chí Minh</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/DN.png" alt="Đà Nẵng" />
                        <span className="location-title">Đà Nẵng</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/DN.png" alt="Cần Thơ" />
                        <span className="location-title">Cần Thơ</span>
                    </div>
                </div>
            </section>
        </main>
    );
}
