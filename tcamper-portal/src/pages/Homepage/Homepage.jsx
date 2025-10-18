import { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../api/api";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import { EffectCoverflow, Navigation, Pagination, Autoplay } from "swiper/modules";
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
    const [searchParams] = useSearchParams();
    const query = searchParams.get("search")?.trim().toLowerCase() || null;

    useEffect(() => {
        api
            .get("/concert")
            .then((res) => {
                console.log("Dữ liệu từ BE:", res.data);
                setConcerts(res.data);
            })
            .catch((err) => {
                console.warn("API lỗi, dùng mock data:", err.message);
            })
            .finally(() => setLoading(false));
    }, []);

    const filtered = useMemo(() => {
        let list = concerts;

        if (tab !== "all") {
            list = list.filter((c) => String(c.type) === String(tab));
        }

        if (query) {
            list = list.filter((c) =>
                c.title.toLowerCase().includes(query)
            );
        }

        return list;
    }, [tab, concerts, query]);

    const banners = [
        { id: 1, img: "/Concept.jpg" },
        { id: 2, img: "/Concept.jpg" },
        { id: 3, img: "/Concept.jpg" },
    ];
    if (loading) return <p>Đang tải dữ liệu...</p>;

    return (
        <main className="home">
            {/* ===== Banner slider ===== */}
            <div className="banner-container">
                <Swiper
                    effect="coverflow"
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView="auto"
                    loop={true}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 180,
                        modifier: 2,
                        slideShadows: false,
                    }}
                    navigation={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    modules={[EffectCoverflow, Navigation, Pagination, Autoplay]}
                    className="banner-swiper"
                >
                    {[...banners, ...banners].map((b) => (
                        <SwiperSlide key={b.id} className="banner-slide">
                            <img src={b.img} alt={`Banner ${b.id}`} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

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
                        <img className="location-cover" src="/HN.png" alt="Hà Nội" />
                        <span className="location-title">Hà Nội</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/HCM.png" alt="TP.HCM" />
                        <span className="location-title">TP. Hồ Chí Minh</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/DN.png" alt="Đà Nẵng" />
                        <span className="location-title">Đà Nẵng</span>
                    </div>
                    <div className="location-card">
                        <img className="location-cover" src="/CT.png" alt="Cần Thơ" />
                        <span className="location-title">Cần Thơ</span>
                    </div>
                </div>
            </section>
        </main>
    );
}
