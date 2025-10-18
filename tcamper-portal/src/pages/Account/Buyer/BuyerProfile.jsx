// src/pages/Account/Buyer/BuyerProfile.jsx
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../Account.css";
import { FaTicketAlt, FaBookmark, FaHistory, FaExclamationCircle, FaTag, FaUser, FaLongArrowAltDown, FaArrowAltCircleRight } from "react-icons/fa";
import { logout, getUserById, getBookingByOrdererId, getListTicketsByIds } from "../../../api/api";


const ORDER_STEPS = [
    "Camper xác nhận đơn",
    "Đã trừ cọc 50%",
    "Vé đang giao dịch",
    "Giao dịch thành công",
    "Xác nhận vé",
    "Giao dịch hoàn tất",
];

const CURRENT_ORDER = {
    createdAt: "26 tháng 6, 2025",
    items: [
        { tier: "XOAY TÍT MŨ STANDING", eventId: "XTM_L1", qty: 1, price: 1_999_000 },
        { tier: "Phí camp", eventId: "", qty: 1, price: 500_000 },
    ],
};

const OTHER_ORDER = {
    createdAt: "26 tháng 6, 2025",
    items: [
        { tier: "HYERI’S FANMEETING TOUR 2025 HTR_Q4", eventId: "", qty: 1, price: 2_500_000 },
        { tier: "Phí camp", eventId: "", qty: 1, price: 500_000 },
    ],
    doneStep: 4,
};

const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN').format(amount).replace(/\s/g, '.');
    };
    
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

function StepsRow({ active  }) {
    return (
        <div className="steps-row">
            {ORDER_STEPS.map((s, idx) => (
                <div key={s} className={`step-chip ${idx <= active ? "done" : "disabled"}`}>
                    <span className="dot"></span>
                    <span>{s}</span>
                </div>
            ))}
        </div>
    );
}

function OrderCard({ order, listTickets}) {
    // const subtotal = order.totalPrice;

    const subtotal = order.totalPrice || 0;
    console.log("the step is"+order.stepBooking);
 console.log("OrderCard props:", { order, listTickets });
    return (
        <div className="order-group">
            {/* Panel theo dõi đơn */}
            <section className="panel panel-track">
                <div className="panel-head">
                    <h3>Đơn hàng mới nhất của bạn</h3>
                    <span className="muted">
                        Tạo đơn {new Date(order.createdAt).toLocaleDateString('vi-VN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        })}
                    </span>
                </div>
                <StepsRow active={order.stepBooking} />
            </section>

            {/* Panel chi tiết đơn */}
            <section className="panel panel-detail">
                <h3>Thông tin vé của bạn</h3>

                <div className="order-table">
                    <div className="row header">
                        <div>Thông tin vé</div>
                        <div className="right">Số lượng</div>
                        <div className="right">Giá tiền</div>
                    </div>
                    {listTickets.map((ticket, index) => (
                        
                        <div key={index} className="row">
                            <div>
                                <div className="strong">{ticket.nameSeat}</div>
                                {/* {ticket.eventId && <div className="muted">{ticket.eventId}</div>} */}
                            </div>
                            <div className="right">01</div>
                            <div className="right">{vnd(ticket.price || 0)}</div>
                        </div>
                    ))}

                   
                </div>
                   <div className="order-total">
                 <div className="row header">
                        <div>Phí Camp</div>
                       </div>
                       
                  <div className="  ">{vnd(order.feeCamp)}</div>
                </div>
                <div className="order-total">
                    <div className="label strong">Tổng cộng</div>
                    <div className="value strong highlight">{vnd(subtotal)}</div>
                </div>
            </section>
        </div>
    );
}



export default function BuyerProfile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [lastbooking, setLastbooking] = useState(null);
    const [listtickets, setListtickets] = useState([]);
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const userString = localStorage.getItem('user');
                console.log("the user is" + userString);
                const userObject = JSON.parse(userString);
                const userId = userObject.id;
                const [userResponse, bookingResponse] = await Promise.all([
                    getUserById(userId),
                    getBookingByOrdererId(userId)
                ]);
                setUser(userResponse.data);
                setBookings(bookingResponse.data);
                const lsbooking = bookingResponse.data[bookingResponse.data.length - 1];
                setLastbooking(lsbooking);

                const ticketIds = lsbooking.ticketIds;
                console.log("Ticket IDs:", ticketIds);
                const listTicketResponse = await getListTicketsByIds(ticketIds);
                console.log("the data of listicket",listTicketResponse.data);
                setListtickets(listTicketResponse.data);

            } catch (err) {
                setError("Không thể tải dữ liệu người dùng.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, []);
    if (loading) {
        return <div>Đang tải dữ liệu...</div>;
    }
    if (error) {
        return <div>Lỗi: {error}</div>;
    }
    if (!user) {
        return <div>Không tìm thấy thông tin người dùng.</div>
    }
    return (
        <main className="account buyer-page">
            <section className="account-layout">
                {/* Sidebar trái */}
                <aside className="account-sidebar">
                    <div className="user-card">
                        <img className="avatar" src={user.avatar} alt={user.displayName} />
                        <div>
                            <div className="hello">Xin chào</div>
                            <div className="name">
                                {user.displayName} <span className="verified">✔</span>
                            </div>
                        </div>
                    </div>

                    <nav className="account-nav">
                        <NavLink to="/account/orders" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaTicketAlt className="icon" /> Vé đã mua <span className="badge">02</span>
                        </NavLink>
                        <NavLink to="/account/saved" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaBookmark className="icon" /> Đã lưu
                        </NavLink>
                        <NavLink to="/account/wallet" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaHistory className="icon" /> Lịch sử giao dịch
                        </NavLink>
                        <NavLink to="/account/claims" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaExclamationCircle className="icon" /> Khiếu nại
                        </NavLink>
                        <NavLink to="/account/listings" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaTag className="icon" /> Rao bán vé của bạn
                        </NavLink>
                        <NavLink to="/account/profile" className={({ isActive }) => (isActive ? "active" : "")}>
                            <FaUser className="icon" /> Thông tin cá nhân
                        </NavLink>
                        <button
                            onClick={async () => {
                                await logout();
                                localStorage.removeItem("user");
                                localStorage.removeItem("token");
                                window.location = "/";
                            }} className="logout-link text-start name" style={{ fontSize: 15, color: "#374151", padding: "8px 12px", borderBottom: "1px solid #e5e7eb" }}>
                            <FaArrowAltCircleRight className="icon" /> Đăng xuất
                        </button>
                    </nav>
                </aside>

                {/* Nội dung phải */}
                <section className="account-content">
                    <section className="wallet-card gradient">
                        <div className="wallet-left">
                            <div className="title">Số dư ví TCamper</div>
                            <div className="amount">{formatCurrency(user.balance) + " VND"}</div>
                        </div>
                        <button className="btn-wallet">+ Nạp tiền</button>
                    </section>
                    <OrderCard order={lastbooking} listTickets={listtickets} />

                    {/* <div>
                        {bookings.length > 0 ? (
                    bookings.map(booking => (
                        <OrderCard
                            key={booking.id} 
                            order={booking}
                            activeStep={booking.EStepBooking}
                        />
                    ))
                ) : (
                    <p>Bạn chưa có đơn hàng nào.</p>
                )}
                 </div>  */}



                    {/* <section className="panel">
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
                    </section> */}
                </section>
            </section>
        </main>
    );
}
