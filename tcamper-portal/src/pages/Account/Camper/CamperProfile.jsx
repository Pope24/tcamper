// src/pages/Account/Camper/CamperProfile.jsx
import { NavLink } from "react-router-dom";
import "../Account.css"; // dùng chung CSS
import { FaTicketAlt, FaBookmark, FaHistory, FaExclamationCircle, FaTag, FaUser } from "react-icons/fa";

/* ===== Mock data ===== */
const USER = {
    name: "Nguyễn Thanh Tùng",
    avatar: "/avatars/camper.png",
    walletMasked: "*****đ",
    notifCount: 4,
};

const BOOKINGS = [
    {
        id: "b1",
        title: "XOAY TRÒN CONCERT [HOÀNG DŨNG]",
        steps: [
            { label: "Xác nhận đơn hàng", done: true },
            { label: "Cọc đơn hàng", done: true },
            { label: "Đang giao dịch", done: true },
            { label: "Giao dịch thành công", done: false },
            { label: "Xác nhận vé", done: false },
            { label: "Giao dịch hoàn tất", done: false },
        ],
    },
    {
        id: "b2",
        title: "HYERI’S FANMEETING TOUR [HYERI]",
        steps: [
            { label: "Xác nhận đơn hàng", done: true },
            { label: "Cọc đơn hàng", done: true },
            { label: "Đang giao dịch", done: false },
            { label: "Giao dịch thành công", done: false },
            { label: "Vé được xác nhận", done: false },
            { label: "Giao dịch hoàn tất", done: false },
        ],
    },
];

const LISTINGS = Array.from({ length: 6 }).map((_, i) => ({
    id: `lst_${i}`,
    title: "Xoay tròn Concert",
    place: "Cung điền kinh Mỹ Đình, Hà Nội",
    status: "Đang rao bán",
    price: 1_500_000,
    cover: "/Ve.png",
}));

/* ===== Helpers ===== */
const vnd = (n) => (Number(n) || 0).toLocaleString("vi-VN") + "VND";

function BookingSteps({ steps }) {
    return (
        <div className="steps-row camper-steps">
            {steps.map((s, idx) => (
                <div
                    key={idx}
                    className={`step-chip ${s.done ? "done" : "disabled"}`}
                >
                    <span className="dot">✔</span>
                    <span>{s.label}</span>
                </div>
            ))}
        </div>
    );
}

export default function CamperProfile() {
    return (
        <main className="account camper-page">
            <section className="account-layout">
                {/* Sidebar trái */}
                <aside className="account-sidebar">
                    <div className="user-card">
                        <img className="avatar" src={USER.avatar} alt={USER.name} />
                        <div>
                            <div className="hello">Xin chào!</div>
                            <div className="name">
                                {USER.name} <span className="verified">✔</span>
                            </div>
                        </div>
                    </div>

                    <nav className="account-nav">
                        <NavLink to="/account/orders" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaTicketAlt className="icon" /> Đơn hàng của bạn <span className="badge">10</span>
                        </NavLink>
                        <NavLink to="/account/wallet">
                            <FaHistory className="icon" /> Lịch sử giao dịch
                        </NavLink>
                        <NavLink to="/account/claims">
                            <FaExclamationCircle className="icon" /> Khiếu nại
                        </NavLink>
                        <NavLink to="/account/listings">
                            <FaTag className="icon" /> Rao bán vé của bạn
                        </NavLink>
                        <NavLink to="/account/profile">
                            <FaUser className="icon" /> Thông tin cá nhân
                        </NavLink>
                    </nav>
                </aside>

                {/* Nội dung phải */}
                <section className="account-content">
                    {/* Wallet */}
                    <section className="wallet-card gradient">
                        <div className="wallet-left">
                            <div className="title">Số dư ví TCamper</div>
                            <div className="amount">{USER.walletMasked}</div>
                        </div>
                        <button className="btn-wallet">+ Nạp tiền</button>
                    </section>

                    {/* Booking alert */}
                    <section className="booking-alert">
                        <span>📩 Bạn có 5 booking mới!</span>
                        <NavLink to="/account/orders">Check đơn hàng</NavLink>
                    </section>

                    {/* Danh sách booking */}
                    {BOOKINGS.map((bk) => (
                        <section key={bk.id} className="panel">
                            <h3>{bk.title}</h3>
                            <BookingSteps steps={bk.steps} />
                        </section>
                    ))}

                    {/* Listings */}
                    <section className="panel">
                        <h3>Vé rao bán của bạn</h3>
                        <div className="listings-grid">
                            {LISTINGS.map((it) => (
                                <article key={it.id} className="listing-card">
                                    <div className="cover">
                                        <img src={it.cover} alt={it.title} loading="lazy" />
                                    </div>
                                    <div className="body">
                                        <h4 className="title">{it.title}</h4>
                                        <div className="meta">
                                            <div className="place">{it.place}</div>
                                            <div className="status">{it.status}</div>
                                        </div>
                                        <div className="price">
                                            Giá bán <b>{vnd(it.price)}</b>
                                        </div>
                                        <div className="actions">
                                            <NavLink className="btn-outline" to="/account/orders">
                                                Tình trạng đơn hàng
                                            </NavLink>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </section>
            </section>
        </main>
    );
}
