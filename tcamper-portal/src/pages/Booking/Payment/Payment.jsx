// src/pages/Booking/Payment/Payment.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Payment.css";
import OTPModal from "../../../components/OTPModal";
import api from "../../../api/api";

const mockEvent = {
    title: "XOAY TRÒN CONCERT [HOÀNG DŨNG]",
    venue: "Cung Điền Kinh Mỹ Đình, Hà Nội",
    address: "Khu đô thị Mỹ Đình, phường Cầu Diễn, Nam Từ Liêm, Hà Nội",
    date: "02 tháng 8, 2025",
    openSale: "09 tháng 7, 2025",
};
const mockSeat = { tier: "XOAY TÍT MŨ STANDING", eventId: "XTM_L1", qty: 1, price: 1_999_000 };
const CAMP_FEE = 500_000;
const payMethods = [
    { id: "wallettc", label: "Số dư ví TCamper", note: "(2.700.000đ)" },
    { id: "vnpay", label: "Thanh toán qua VNPAY", note: "Quét mã QR để thanh toán" },
    { id: "card", label: "Credit/Debit Card", note: "Thêm thẻ mới" },
];

const fmtVND = (n) => (Number(n) || 0).toLocaleString("vi-VN") + " VND";

export default function Payment() {
    const nav = useNavigate();
    const [method, setMethod] = useState("");
    const [coupon, setCoupon] = useState("");
    const [left, setLeft] = useState(15 * 60);
    const [showOTP, setShowOTP] = useState(false);
    const [loading, setLoading] = useState(false);

    const ticketTotal = mockSeat.price * mockSeat.qty;
    const grandTotal = useMemo(() => ticketTotal + CAMP_FEE, [ticketTotal]);
    const mm = String(Math.floor(left / 60)).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");

    useEffect(() => {
        const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
        return () => clearInterval(t);
    }, []);

    const onPay = () => {
        if (!method) return alert("Vui lòng chọn phương thức thanh toán.");
        setShowOTP(true);
    };

    const onOtpSuccess = async (code) => {
        setShowOTP(false);
        setLoading(true);
        try {
            const payload = {
                method,
                coupon: coupon || null,
                otp: code,
                seat: mockSeat,
                campFee: CAMP_FEE,
                total: grandTotal,
            };
            const res = await api.post("/payment", payload);
            console.log("✅ Payment success:", res.data);
            nav("/booking/success");
        } catch (err) {
            console.error("❌ Payment API error:", err.message);
            alert("Thanh toán thất bại. Vui lòng thử lại.");
        } finally {
            setLoading(false);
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
                    <h2 className="event-title">{mockEvent.title}</h2>
                    <div className="event-where">{mockEvent.venue}<br />{mockEvent.address}</div>
                    <div className="event-when">
                        <div><b>Ngày diễn ra</b>: {mockEvent.date}</div>
                        <div><b>Ngày mở bán</b>: {mockEvent.openSale}</div>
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
                                    onChange={() => setMethod(m.id)}
                                />
                                <span className="method-label">{m.label}</span>
                                {m.note && <span className="method-note"> {m.note}</span>}
                            </label>
                        ))}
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
                        <div className="panel-head">
                            <h3>Thông tin đặt vé</h3>
                            <Link to="/booking/seat-selection" className="link-change">Chọn lại vé</Link>
                        </div>
                        <div className="summary-body">
                            <div className="line"><span>Loại vé</span><span>{mockSeat.tier}</span></div>
                            <div className="line"><span>Mã sự kiện</span><span>{mockSeat.eventId}</span></div>
                            <hr />
                            <div className="line"><span>Giá tiền</span><span>{fmtVND(ticketTotal)}</span></div>
                            <div className="line"><span>Phí camp</span><span>{fmtVND(CAMP_FEE)}</span></div>
                            <div className="total-row"><b>Tổng cộng</b><b>{fmtVND(grandTotal)}</b></div>
                        </div>
                        <button
                            className="btn-primary full"
                            onClick={onPay}
                            disabled={!method || left === 0 || loading}
                        >
                            {loading ? "Đang xử lý..." : "Thanh toán"}
                        </button>
                    </section>
                </aside>
            </section>

            <OTPModal
                open={showOTP}
                onClose={() => setShowOTP(false)}
                onSuccess={onOtpSuccess}
                length={6}
                ttlSec={5 * 60}
            />
        </main>
    );
}
