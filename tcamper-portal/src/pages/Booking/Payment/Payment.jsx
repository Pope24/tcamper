// src/pages/Booking/Payment/Payment.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Payment.css";
import ConfirmPaymentModal from "../../../components/ConfirmPaymentModal";
import api from "../../../api/api";
import { useBooking } from "../../../context/BookingContext";

const mockSeat = { tier: "XOAY TÍT MŨ STANDING", eventId: "XTM_L1", qty: 1, price: 1_999_000 };
const CAMP_FEE = 500_000;
const payMethods = [
    { id: "wallettc", label: "Số dư ví TCamper", note: "Trừ vào số dư ví" },
    { id: "vnpay", label: "Thanh toán qua ngân hàng", note: "Quét mã QR để thanh toán" }
];

const fmtVND = (n) => (Number(n) || 0).toLocaleString("vi-VN") + " VND";

export default function Payment() {
    const nav = useNavigate();
    const { seats, setSeats, info, setInfo, camper, setCamper, campRequest, setCampRequest, total, concertChosen, setConcertChosen } = useBooking();
    const [method, setMethod] = useState("");
    const [coupon, setCoupon] = useState("");
    const [left, setLeft] = useState(15 * 60);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const ticketTotal = useMemo(() => {
        return seats.reduce((sum, seat) => sum + seat.price * seat.qty, 0);
    }, [seats]);

    const grandTotal = useMemo(() => {
        return ticketTotal + camper.metadata.fee;
    }, [ticketTotal, camper.metadata.fee]);
    const mm = String(Math.floor(left / 60)).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");

    useEffect(() => {
        console.log(seats);
        console.log(info);
        console.log(camper.metadata.fee);
        const fetchUser = async () => {
            try {
                const userId = JSON.parse(localStorage.getItem("user")).id;
                const res = await api.get('/user/' + userId);
                setUser(res.data);
            } catch (error) {
                console.error("Lỗi khi fetch user:", error);
            }
        };

        fetchUser();
        const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
        return () => clearInterval(t);
    }, []);

    const onPay = () => {
        if (error) return;
        if (!method) return alert("Vui lòng chọn phương thức thanh toán.");
        setShowConfirm(true);
    };

    const handleConfirmPayment = async () => {
        try {
            setLoading(true);
            const bodyBooking = {
                ticketIds: seats.map(s => s.id),
                camperId: camper.id,
                ordererId: user.id,
                stepBooking: 0,
                totalPrice: grandTotal,
                feeCamp: camper.metadata.fee,
                isPaid: false
            };
            const resBooking = await api.post("/booking", bodyBooking);
            const bodyPayment = {
                userId: user.id,
                bookingId: resBooking.data.booking.id,
                type: 2,
                amount: grandTotal,
                description: "Thanh toán đặt vé",
            };
            console.log(resBooking)
            console.log(bodyPayment)
            const resPayment = await api.post("/payment", bodyPayment);

            const payUrl = resPayment.data?.payUrl || resPayment.data?.url || resPayment.data;

            if (payUrl) {
                window.location.href = payUrl;
            } else {
                alert("Không tìm thấy link thanh toán trong phản hồi!");
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
            setShowConfirm(false);
        }
    };

    return (
        <main className="booking payment-page">
            <section className="step-header">
                <div className="step-header-top">
                    <h1 className="page-title">Thanh toán</h1>
                    <p className="page-subtitle">Vui lòng check kĩ lại thông tin vé trước khi thanh toán</p>
                </div>
                <ol className="booking-steps">
                    <li className="booking-step done">Chọn vé</li>
                    <li className="booking-step done">Điền thông tin</li>
                    <li className="booking-step done">Chọn Camper</li>
                    <li className="booking-step current">Thanh toán</li>
                </ol>
            </section>

            <section className="event-header">
                <div className="event-info">
                    <h2 className="event-title">{concertChosen.title}</h2>
                    <div className="event-where">{concertChosen.address}</div>
                    <div className="event-when">
                        <div><b>Ngày diễn ra</b>: {new Date(concertChosen.eventOpenTime).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                        })}</div>
                        <div><b>Ngày mở bán</b>: {new Date(concertChosen.openTime).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                        })}</div>
                    </div>
                </div>
                <aside className="countdown">
                    <div className="countdown-title">Hoàn tất thanh toán trong</div>
                    <div className="timer"><span>{mm}</span>:<span>{ss}</span></div>
                </aside>
            </section>

            <section className="payment-layout">
                <section className="left-col">
                    <section className="panel">
                        <h3>Thông tin vé &amp; Lưu ý</h3>
                        <ul>
                            <li>Vé hiển thị trong trang cá nhân, mục <b>“Vé đã mua”</b>.</li>
                            <li>Khi camp “<b>Thành công</b>”, hãy nhấn <b>“Đã nhận được vé”</b>.</li>
                            <li>Quá 24h từ ngày concert, nếu không khiếu nại/xác nhận nhận vé, hệ thống mặc định đơn hàng thành công.</li>
                        </ul>
                    </section>

                    <section className="panel">
                        <h3>Phương thức thanh toán</h3>
                        {payMethods.map((m) => (
                            <label key={m.id} className="method">
                                <input
                                    type="radio"
                                    name="paymethod"
                                    value={m.id}
                                    checked={method === m.id}
                                    onChange={() => {
                                        if (m.id === "wallettc" && user.balance < grandTotal) {
                                            setError("⚠️ Số dư ví không đủ để thanh toán!");
                                        } else {
                                            setError(null);
                                        }
                                        setMethod(m.id);
                                    }}
                                />
                                <span className="method-label">{m.label}</span>
                                {m.note && <span className="method-note"> {m.note}</span>}
                            </label>
                        ))}
                        {error && (
                            <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
                                {error}
                            </p>
                        )}
                    </section>

                    <section className="panel">
                        <h3>Mã khuyến mãi</h3>
                        <div className="coupon-row">
                            <input
                                type="text"
                                placeholder="Nhập mã khuyến mãi"
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value)}
                            />
                            <button type="button" className="btn-outline" onClick={() => alert("UI-only")}>
                                Áp dụng
                            </button>
                        </div>
                    </section>
                </section>

                <aside className="right-col">
                    <section className="panel summary-card">
                        <div className="panel-head d-flex justify-content-between align-items-center">
                            <h3>Thông tin đặt vé</h3>
                            <Link to="/booking/seat-selection" className="link-change">Chọn lại vé</Link>
                        </div>

                        <div className="summary-body">
                            {seats.map((seat, index) => (
                                <div key={seat.id} className="mb-3 pb-2 border-bottom">
                                    <div className="line d-flex justify-content-between">
                                        <span>Loại vé</span>
                                        <span>{seat.tier}</span>
                                    </div>
                                    <div className="line d-flex justify-content-between">
                                        <span>Số lượng</span>
                                        <span>{seat.qty}</span>
                                    </div>
                                    <div className="line d-flex justify-content-between">
                                        <span>Giá vé</span>
                                        <span>{fmtVND(seat.price)}</span>
                                    </div>
                                </div>
                            ))}

                            <div className="line d-flex justify-content-between">
                                <span>Phí camp</span>
                                <span>{fmtVND(camper.metadata.fee)}</span>
                            </div>

                            <div className="total-row d-flex justify-content-between fw-bold mt-2">
                                <b>Tổng cộng</b>
                                <b>{fmtVND(grandTotal)}</b>
                            </div>
                        </div>

                        <button
                            className="btn btn-primary w-100 mt-3"
                            onClick={onPay}
                            disabled={!method || left === 0 || loading}
                        >
                            {loading ? "Đang xử lý..." : "Thanh toán"}
                        </button>
                    </section>
                </aside>

            </section>
            <ConfirmPaymentModal
                open={showConfirm}
                onClose={() => setShowConfirm(false)}
                onConfirm={handleConfirmPayment}
                loading={loading}
                info={{
                    ticketType: mockSeat.tier,
                    methodLabel: payMethods.find((m) => m.id === method)?.label,
                    total: fmtVND(grandTotal),
                }}
            />
        </main>
    );
}
