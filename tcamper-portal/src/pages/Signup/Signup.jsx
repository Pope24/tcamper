// src/pages/Signup/Signup.jsx
import { useState, useEffect } from "react";
import "./Signup.css";
import api from "../../api/api"; 

export default function Signup() {
    const [role, setRole] = useState("0");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setAgree] = useState(false);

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
                confirmPassword,
                IsCamper: role == "1"
            });
            console.log(res)
            console.log(role)
            console.log("✅ Register API:", res.data);
            alert("Đăng ký thành công! Vui lòng kiểm tra email để xác minh.");
            window.location.href = "/login";
        } catch (err) {
            alert("Vui lòng kiểm tra lại thông tin đăng nhập")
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
                        onChange={(e) => setRole(Number(e.target.value))}
                    >
                        <option value="0">Người mua</option>
                        <option value="1">Người bán</option>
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

                            <input
                                className="signup-input with-button mt-3"
                                type="email"
                                placeholder="Nhập địa chỉ email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                            className="signup-input mt-3"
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
