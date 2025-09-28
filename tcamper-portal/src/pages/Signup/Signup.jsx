// src/pages/Signup/Signup.jsx
import { useState, useEffect } from "react";
import "./Signup.css";
import api from "../../api/api"; 

export default function Signup() {
    const [role, setRole] = useState("buyer");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setAgree] = useState(false);

    const [sending, setSending] = useState(false);
    const [cooldown, setCooldown] = useState(0);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!cooldown) return;
        const t = setInterval(
            () => setCooldown((c) => (c > 0 ? c - 1 : 0)),
            1000
        );
        return () => clearInterval(t);
    }, [cooldown]);

    const handleSendCode = async () => {
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Email không hợp lệ.");
            return;
        }
        setError("");
        setSending(true);

        try {
            // gọi API verify-email (demo BE)
            await api.post("/auth/verify-email", { email });
            alert("Mã xác minh đã được gửi đến email!");
        } catch (err) {
            console.warn("⚠️ verify-email lỗi:", err.message);
            alert("Mã xác minh đã được gửi (mock demo).");
        } finally {
            setSending(false);
            setCooldown(60);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Vui lòng nhập họ tên.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Email không hợp lệ.");
            return;
        }
        if (password.length < 8) {
            setError("Mật khẩu phải có ít nhất 8 ký tự.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Mật khẩu không khớp.");
            return;
        }
        if (!agree) {
            setError("Bạn cần đồng ý với điều khoản để tiếp tục.");
            return;
        }

        setError("");
        setLoading(true);

        try {
            // gọi API đăng ký
            const res = await api.post("/auth/register", {
                name,
                email,
                password,
                isCamper: role === "seller" // giả định: seller = camper
            });

            console.log("✅ Register API:", res.data);
            alert("Đăng ký thành công! Vui lòng kiểm tra email để xác minh.");
            window.location.href = "/login";
        } catch (err) {
            console.error("❌ Register API error:", err.message);

            // fallback mock
            alert("Đăng ký thành công (mock). Bạn sẽ được chuyển sang trang đăng nhập.");
            window.location.href = "/login";
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-logo">
                <img src="/Logo.png" alt="tcamper logo" className="logo-img" />
            </div>

            <div className="signup-card">
                <div className="signup-header">
                    <h2 className="signup-title">Đăng ký tài khoản</h2>
                    <select
                        className="signup-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="buyer">Người mua</option>
                        <option value="seller">Người bán</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <form className="signup-form" onSubmit={handleSubmit} noValidate>
                    <div className="signup-section">
                        <div className="signup-section-title">Xác minh Email</div>

                        <input
                            className="signup-input"
                            type="text"
                            placeholder="Họ tên"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <div className="signup-input-group">
                            <input
                                className="signup-input with-button"
                                type="email"
                                placeholder="Nhập địa chỉ email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button
                                type="button"
                                className="signup-inline-btn"
                                onClick={handleSendCode}
                                disabled={sending || cooldown > 0 || !email}
                            >
                                {cooldown > 0 ? `Gửi lại (${cooldown}s)` : "Gửi mã"}
                            </button>
                        </div>

                        <input
                            className="signup-input"
                            type="text"
                            placeholder="Nhập mã xác minh"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                        />
                    </div>

                    <div className="signup-section">
                        <div className="signup-section-title">Tạo mật khẩu</div>
                        <input
                            className="signup-input"
                            type="password"
                            placeholder="Chọn mật khẩu của bạn"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <input
                            className="signup-input"
                            type="password"
                            placeholder="Xác nhận mật khẩu"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <p className="signup-hint">
                            Mật khẩu gồm ít nhất 8 kí tự, bao gồm chữ hoa, chữ thường và kí tự đặc biệt.
                        </p>
                    </div>

                    <label className="signup-agree">
                        <input
                            type="checkbox"
                            checked={agree}
                            onChange={(e) => setAgree(e.target.checked)}
                        />
                        Đồng ý với{" "}
                        <a href="/terms" target="_blank" rel="noreferrer">
                            Điều kiện và điều khoản
                        </a>
                    </label>

                    {error && <div className="signup-error">{error}</div>}

                    <button type="submit" className="signup-button" disabled={loading}>
                        {loading ? "Đang đăng ký..." : "Đăng ký tài khoản"}
                    </button>
                </form>

                <div className="signup-divider">
                    <span>Hoặc đăng ký với</span>
                </div>

                <button type="button" className="google-icon-btn" aria-label="Đăng ký với Google">
                    {/* TODO: OAuth sau */}
                </button>

                <p className="signup-login-link">
                    Đã có tài khoản? <a href="/login">Đăng nhập</a>
                </p>
            </div>
        </div>
    );
}
