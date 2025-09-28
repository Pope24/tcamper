// src/pages/Booking/CampRequest/CampRequest.jsx
import { useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CampRequest.css";
import { useBooking } from "../../../context/BookingContext";
import api from "../../../api/api";

export default function CampRequest() {
    const nav = useNavigate();
    const { seats, info, camper, total = 0 } = useBooking();

    const CAMP_FEE = 500_000;

    const vndFmt = useMemo(
        () => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }),
        []
    );
    const formatVND = (n) => vndFmt.format(Number(n) || 0);

    // Tổng cộng (tiền vé + phí camp)
    const grandTotal = useMemo(() => {
        const ticket = Number(total) || 0;
        return ticket + CAMP_FEE;
    }, [total]);

    // Gọi API khi thanh toán
    const onPay = useCallback(async () => {
        try {
            const payload = {
                seats,
                info,
                camper,
                campFee: CAMP_FEE,
                total,
                grandTotal,
            };

            console.log("📤 Sending booking payload:", payload);
            const res = await api.post("/booking", payload);
            console.log("✅ Booking created:", res.data);

            // Nếu thành công thì đi đến trang payment
            nav("/booking/payment");
        } catch (err) {
            console.error("❌ Booking API error:", err);
            alert("Có lỗi khi tạo booking, vui lòng thử lại.");
        }
    }, [seats, info, camper, total, grandTotal, nav]);

    return (
        <main className="booking request-page">
            {/* Breadcrumb / bước */}
            <section className="step-header">
                <h1 className="page-title">Tạo yêu cầu camp</h1>
                <p className="page-subtitle">
                    Vui lòng check kĩ lại thông tin vé trước khi thanh toán
                </p>
                <ol className="steps">
                    <li className="step done">Chọn vé</li>
                    <li className="step done">Điền thông tin</li>
                    <li className="step done">Chọn Camper</li>
                    <li className="step current">Thanh toán</li>
                </ol>
            </section>

            {/* Layout 2 cột */}
            <section className="request-layout">
                {/* Thông tin camper */}
                <aside className="panel camper-card">
                    <div className="panel-head">
                        <h3>Thông tin camper</h3>
                        <Link to="/booking/camper-choice" className="link-change">
                            Chọn camper khác
                        </Link>
                    </div>

                    <div className="camper-profile clean">
                        <div className="info">
                            <div className="name">{camper?.name || "—"}</div>
                            <div className="meta">
                                <div className="row">
                                    <span className="label">Mã khách hàng:</span>
                                    <span className="value">{info?.customerCode || "—"}</span>
                                </div>
                                <div className="row">
                                    <span className="label">SDT:</span>
                                    <span className="value">{info?.phone || "—"}</span>
                                </div>
                                <div className="row">
                                    <span className="label">Email:</span>
                                    <span className="value">{info?.email || "—"}</span>
                                </div>
                            </div>

                        </div>
                    </div>


                </aside>

                {/* Đơn của bạn */}
                <section className="panel order-card">
                    <div className="panel-head">
                        <h3>Đơn của bạn</h3>
                    </div>

                    {/* Thông tin cá nhân */}
                    <section className="order-section">
                        <div className="section-head">
                            <h4>Thông tin cá nhân</h4>
                            <Link to="/booking/info" className="link-change">
                                Chỉnh sửa thông tin cá nhân
                            </Link>
                        </div>
                        <div className="grid two-cols">
                            <div>
                                <div className="label">Họ tên:</div>
                                <div className="value">{info?.fullName || "—"}</div>
                            </div>
                            <div>
                                <div className="label">Mã khách hàng:</div>
                                <div className="value">{info?.customerCode || "—"}</div>
                            </div>
                            <div>
                                <div className="label">SDT:</div>
                                <div className="value">{info?.phone || "—"}</div>
                            </div>
                            <div>
                                <div className="label">Email:</div>
                                <div className="value">{info?.email || "—"}</div>
                            </div>
                        </div>
                    </section>

                    {/* Thông tin vé */}
                    <section className="order-section">
                        <h4>Thông tin vé</h4>
                        <div className="table-like">
                            <div className="row header">
                                <div className="cell">Loại vé</div>
                                <div className="cell right">Số lượng</div>
                                <div className="cell right">Giá vé</div>
                            </div>
                            {seats.length === 0 ? (
                                <div className="row">
                                    <div className="cell">Chưa chọn vé</div>
                                </div>
                            ) : (
                                seats.map((s, idx) => (
                                    <div className="row" key={idx}>
                                        <div className="cell">
                                            <div className="strong">{s.tier}</div>
                                            <div className="sub">{s.eventId}</div>
                                        </div>
                                        <div className="cell right">{s.qty}</div>
                                        <div className="cell right">
                                            {formatVND(s.price * s.qty)}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    {/* Phí camp */}
                    <section className="order-section">
                        <h4>Phí camp</h4>
                        <div className="table-like">
                            <div className="row header">
                                <div className="cell">Loại phí</div>
                                <div className="cell right">Số lượng</div>
                                <div className="cell right">Phí camp</div>
                            </div>
                            <div className="row">
                                <div className="cell">
                                    <div className="strong">Camp service</div>
                                    <div className="sub muted">
                                        Ngày tạo đơn:{" "}
                                        {new Date().toLocaleDateString("vi-VN")}
                                    </div>
                                </div>
                                <div className="cell right">01</div>
                                <div className="cell right">{formatVND(CAMP_FEE)}</div>
                            </div>
                        </div>
                    </section>

                    {/* Tổng cộng */}
                    <section className="order-total">
                        <div className="label strong">Tổng cộng</div>
                        <div className="value strong highlight">
                            {formatVND(grandTotal)}
                        </div>
                    </section>
                </section>
            </section>

            {/* Thanh hành động dưới */}
            <section className="request-actions-bar">
                <Link to="/booking/camper-choice" className="btn-secondary">
                    Quay lại
                </Link>
                <button className="btn-primary" onClick={onPay}>
                    Thanh toán
                </button>
            </section>
        </main>
    );
}
