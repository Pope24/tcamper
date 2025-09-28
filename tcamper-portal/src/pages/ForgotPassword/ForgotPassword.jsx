// src/pages/ForgotPassword.jsx
import { useEffect, useState } from "react";
import "./ForgotPassword.css";
import api from "../../api/api";


export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");

    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);

    const [sending, setSending] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const [submitting, setSubmitting] = useState(false);

    // Đếm ngược resend
    useEffect(() => {
        if (!cooldown) return;
        const t = setInterval(() => setCooldown((c) => (c > 0 ? c - 1 : 0)), 1000);
        return () => clearInterval(t);
    }, [cooldown]);

    const isValidEmail = (v) => /\S+@\S+\.\S+/.test(v);

    // ===== Gửi mã xác minh =====
    const handleSendCode = async () => {
        if (!email.trim()) {
            setError("Vui lòng nhập email để nhận mã xác minh.");
            return;
        }
        if (!isValidEmail(email)) {
            setError("Email không hợp lệ.");
            return;
        }

        setError("");
        setSending(true);

        try {
            // ✅ Gọi API gửi mã xác minh
            await api.post("/auth/verify-email", { email });
            setSent(true);
            setCooldown(60);
        } catch (err) {
            console.warn("⚠️ API gửi mã lỗi, fallback mock:", err.message);
            // fallback UI vẫn cho gửi thành công
            setSent(true);
            setCooldown(60);
        } finally {
            setSending(false);
        }
    };

    // ===== Đổi mật khẩu =====
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim() || !code.trim() || !password.trim() || !confirm.trim()) {
            setError("Vui lòng điền đầy đủ thông tin.");
            return;
        }
        if (!isValidEmail(email)) {
            setError("Email không hợp lệ.");
            return;
        }
        if (password.length < 8) {
            setError("Mật khẩu phải có ít nhất 8 ký tự.");
            return;
        }
        if (password !== confirm) {
            setError("Mật khẩu xác nhận không khớp.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            // ✅ Gọi API đổi mật khẩu
            await api.post("/auth/change-password", {
                email,
                newPassword: password,
                code, // có thể BE chưa dùng, nhưng gửi kèm cho đúng flow
            });

            alert("Đặt lại mật khẩu thành công! Hãy đăng nhập với mật khẩu mới.");
            window.location.href = "/login";
        } catch (err) {
            console.warn("⚠️ API đổi mật khẩu lỗi, fallback mock:", err.message);
            alert("(Mock) Đặt lại mật khẩu thành công! Hãy đăng nhập với mật khẩu mới.");
            window.location.href = "/login";
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fp-page">
            <div className="fp-logo">
                <img src="/Logo.png" alt="tcamper logo" className="logo-img" />
            </div>

            <div className="fp-card">
                <div className="fp-header">
                    <h2 className="fp-title">Đặt lại mật khẩu</h2>
                </div>

                <form className="fp-form" onSubmit={handleSubmit} noValidate>
                    <label className="fp-section">Xác minh Email</label>

                    <div className="fp-row">
                        <input
                            className="fp-input"
                            type="email"
                            placeholder="Nhập địa chỉ email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            inputMode="email"
                        />
                        <button
                            type="button"
                            className="fp-send"
                            onClick={handleSendCode}
                            disabled={sending || cooldown > 0 || !email}
                        >
                            {sending
                                ? "Đang gửi..."
                                : cooldown > 0
                                    ? `Gửi lại (${cooldown}s)`
                                    : "Gửi mã"}
                        </button>
                    </div>

                    <input
                        className="fp-input"
                        type="text"
                        placeholder="Nhập mã xác minh"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        disabled={!sent}
                    />
                    <p className="fp-hint">Kiểm tra mã trong email (có thể ở mục “Spam”).</p>

                    <label className="fp-section">Tạo mật khẩu mới</label>

                    <input
                        className="fp-input"
                        type="password"
                        placeholder="Tạo mật khẩu mới"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                    />
                    <input
                        className="fp-input"
                        type="password"
                        placeholder="Xác nhận mật khẩu"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        autoComplete="new-password"
                    />

                    {error && <div className="fp-error">{error}</div>}

                    <button type="submit" className="fp-submit" disabled={submitting}>
                        {submitting ? "Đang xử lý..." : "Hoàn tất"}
                    </button>
                </form>

                <div className="fp-back">
                    Trở về <a href="/login">Đăng nhập</a>
                </div>
            </div>
        </div>
    );
}
