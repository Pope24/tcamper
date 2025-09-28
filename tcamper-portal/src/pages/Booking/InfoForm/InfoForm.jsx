// src/pages/Booking/InfoForm/InfoForm.jsx
import { useEffect, useState } from "react";
import "./InfoForm.css";
import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../../../context/BookingContext";
import { getCurrentUser } from "../../../utils/auth";
import API from "../../../api/api"; 

export default function InfoForm() {
    const nav = useNavigate();
    const { seats, total, info, setInfo } = useBooking();
    const user = getCurrentUser();

    const [agreed, setAgreed] = useState(false);
    const [errors, setErrors] = useState({});

    // tự điền email nếu có
    useEffect(() => {
        if (user?.email && !info.email) {
            setInfo({ ...info, email: user.email });
        }
    }, [user]);

    // validate
    const validate = () => {
        const next = {};
        if (!info.fullName?.trim()) next.fullName = "Vui lòng nhập họ và tên.";
        if (!info.email?.trim() || !/\S+@\S+\.\S+/.test(info.email))
            next.email = "Email không hợp lệ.";
        if (!info.phone?.trim()) next.phone = "Vui lòng nhập số điện thoại.";
        if (!agreed)
            next.agreed = "Bạn cần đồng ý với quy định của ban tổ chức.";
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        
        API.post("/booking", {
            seats,
            info,
            total,
        })
            .then((res) => {
                console.log("✅ API booking response:", res.data);
                nav("/booking/camper"); 
            })
            .catch((err) => {
                console.error("⚠️ API lỗi:", err.message);
               
                nav("/booking/camper-choice");
            });
    };

    const ageOptions = [
        { value: "", label: "Chọn độ tuổi" },
        { value: "u18", label: "Dưới 18" },
        { value: "18-24", label: "18–24" },
        { value: "25-34", label: "25–34" },
        { value: "35-44", label: "35–44" },
        { value: "45+", label: "45+" },
    ];

    return (
        <main className="booking info-page">
            <section className="step-header">
                <h1 className="page-title">Điền thông tin cá nhân</h1>
                <p className="page-subtitle">Điền đầy đủ thông tin cá nhân</p>
                <ol className="steps">
                    <li className="step done">Chọn vé</li>
                    <li className="step current">Điền thông tin</li>
                    <li className="step">Chọn Camper</li>
                    <li className="step">Thanh toán</li>
                </ol>
            </section>

            <section className="info-layout">
                {/* Tóm tắt vé */}
                {/* Tóm tắt vé */}
                <aside className="summary-card">
                    <div className="summary-head">
                        <h3>Thông tin đặt vé</h3>
                        <Link to="/booking/seat-selection" className="link-change">
                            Chọn lại vé
                        </Link>
                    </div>

                    <div className="summary-body">
                        {seats.length === 0 ? (
                            <p>Chưa chọn vé nào.</p>
                        ) : (
                            seats.map((s, idx) => (
                                <div className="row" key={idx}>
                                    <div className="col">
                                        <div className="label">Loại vé</div>
                                        <div className="value">
                                            {s.tier}
                                            <div className="value small">{s.eventId}</div>
                                        </div>
                                    </div>
                                    <div className="col right">
                                        <div className="label">Số lượng</div>
                                        <div className="value">
                                            {String(s.qty).padStart(2, "0")}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}

                        <hr className="divider" />

                        <div className="row subtotal">
                            <div className="label">Tạm tính</div>
                            <div className="value strong">
                                {total.toLocaleString("vi-VN")}
                            </div>
                        </div>
                    </div>

                    <button
                        form="info-form"
                        type="submit"
                        className="btn-primary full"
                    >
                        Tiếp tục
                    </button>
                </aside>


                {/* Form cá nhân */}
                <section className="form-card">
                    <h3>Thông tin cá nhân</h3>

                    <form id="info-form" className="form" onSubmit={onSubmit} noValidate>
                        <div className="form-group">
                            <label className="required">Họ và tên người tham dự</label>
                            <input
                                type="text"
                                value={info.fullName || ""}
                                onChange={(e) =>
                                    setInfo({ ...info, fullName: e.target.value })
                                }
                                placeholder="Nguyen Van A"
                            />
                            {errors.fullName && (
                                <div className="field-error">{errors.fullName}</div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="required">Email của bạn</label>
                            <input
                                type="email"
                                value={info.email || ""}
                                onChange={(e) =>
                                    setInfo({ ...info, email: e.target.value })
                                }
                                placeholder="email@domain.com"
                                autoComplete="email"
                                inputMode="email"
                            />
                            {errors.email && (
                                <div className="field-error">{errors.email}</div>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Độ tuổi</label>
                                <select
                                    value={info.ageRange || ""}
                                    onChange={(e) =>
                                        setInfo({ ...info, ageRange: e.target.value })
                                    }
                                >
                                    {ageOptions.map((o) => (
                                        <option key={o.value} value={o.value}>
                                            {o.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="required">Số điện thoại</label>
                                <input
                                    type="tel"
                                    value={info.phone || ""}
                                    onChange={(e) =>
                                        setInfo({ ...info, phone: e.target.value })
                                    }
                                    placeholder="Nhập số điện thoại"
                                    autoComplete="tel"
                                    inputMode="tel"
                                />
                                {errors.phone && (
                                    <div className="field-error">{errors.phone}</div>
                                )}
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Mã khách hàng</label>
                            <input
                                type="text"
                                value={info.customerCode || ""}
                                onChange={(e) =>
                                    setInfo({ ...info, customerCode: e.target.value })
                                }
                                placeholder="887009293100"
                            />
                        </div>

                        <div className="form-group checkbox">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                />
                                <span>
                                    Tôi cam kết đồng ý và tuân thủ những quy định bắt buộc
                                    của ban tổ chức sự kiện
                                </span>
                            </label>
                            {errors.agreed && (
                                <div className="field-error">{errors.agreed}</div>
                            )}
                        </div>

                        <div className="form-actions">
                            <Link to="/booking/seat-selection" className="btn-secondary">
                                Quay lại
                            </Link>
                            
                        </div>
                    </form>
                </section>
            </section>
        </main>
    );
}
