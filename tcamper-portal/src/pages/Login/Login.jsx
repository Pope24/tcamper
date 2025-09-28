// src/pages/Login/Login.jsx
import { useState } from "react";
import "./Login.css";
import { setAuth } from "../../utils/auth";
import api from "../../api/api"; // axios instance trỏ về Tcamper-server

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [role, setRole] = useState("customer"); // dùng cho fallback mock
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const isValidEmail = (v) => /\S+@\S+\.\S+/.test(v);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            setError("Vui lòng nhập đầy đủ email và mật khẩu.");
            return;
        }
        if (!isValidEmail(email)) {
            setError("Email không hợp lệ.");
            return;
        }

        setError("");
        setLoading(true);

        try {
            // ✅ gọi API login ở BE
            const res = await api.post("/auth/login", {
                email,
                password,
                rememberMe: remember,
            });

            const userData = res.data;

            // lưu trạng thái đăng nhập thật
            setAuth({
                user: {
                    id: userData.id,
                    name: userData.displayName || "User",
                    email: userData.email,
                    role: userData.role,
                    avatar: userData.avatar,
                },
                token: userData.token,
                remember,
            });

            window.location.href = userData.redirectUrl || "/";
        } catch (err) {
            console.warn("⚠️ API login lỗi:", err.message);

            // ✅ fallback mock để test UI
            setAuth({
                user: {
                    id: "mock-1",
                    name: "Mock User",
                    email,
                    role, // lấy từ select ở FE
                },
                token: "mock-token",
                remember,
            });

            window.location.href = "/";
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-logo">
                <img src="/Logo.png" alt="tcamper logo" className="logo-img" />
            </div>

            <div className="login-card">
                <div className="login-header">
                    <h2 className="login-title">Đăng nhập</h2>
                    {/* Dropdown role để chọn mock role khi test */}
                    <select
                        className="login-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        aria-label="Chọn vai trò"
                    >
                        <option value="customer">Customer</option>
                        <option value="camper">Camper</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <form className="login-form" onSubmit={handleSubmit} noValidate>
                    <input
                        className="login-input"
                        type="email"
                        placeholder="Nhập địa chỉ email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        inputMode="email"
                        aria-invalid={!!error}
                    />

                    <input
                        className="login-input"
                        type="password"
                        placeholder="Nhập mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        aria-invalid={!!error}
                    />

                    {error && <div className="login-error" role="alert">{error}</div>}

                    <div className="login-options">
                        <label>
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Tự động đăng nhập
                        </label>
                        <a className="forgot-password" href="forgot-password">
                            Quên mật khẩu?
                        </a>
                    </div>

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </button>
                </form>

                <div className="login-divider">
                    <span>Hoặc đăng nhập với</span>
                </div>

                <button type="button" className="google-icon-btn" aria-label="Đăng nhập với Google" disabled>
                    {/* TODO: OAuth sau */}
                </button>

                <p className="login-register">
                    Chưa có tài khoản?{" "}
                    <a className="register-link" href="signup">
                        Đăng ký ngay
                    </a>
                </p>
            </div>
        </div>
    );
}
