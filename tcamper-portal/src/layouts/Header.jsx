import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import { getCurrentUser, clearAuth } from "../utils/auth";

// icons
import { FaTicketAlt, FaRegCommentAlt, FaRegUserCircle, FaSignOutAlt } from "react-icons/fa";

export default function Header() {
    const [q, setQ] = useState("");
    const [user, setUser] = useState(() => getCurrentUser());
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const update = () => setUser(getCurrentUser());
        window.addEventListener("auth:changed", update);
        window.addEventListener("storage", update);
        return () => {
            window.removeEventListener("auth:changed", update);
            window.removeEventListener("storage", update);
        };
    }, []);

    // đóng dropdown khi click ra ngoài
    useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (q.trim()) {
            navigate(`/search?q=${encodeURIComponent(q)}`);
        }
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo + Search */}
                <div className="header-left">
                    <Link to="/" className="logo">
                        {/* Đặt file logo thật trong public/logo.png */}
                        <img src="/logo.png" alt="TCamper" />
                    </Link>

                    <form className="search" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Tìm concert bạn thích..."
                        />
                        <button type="submit" className="search-btn" aria-label="Tìm kiếm"></button>
                    </form>
                </div>

                {/* Nav + Actions */}
                <div className="header-right">
                    <nav className="nav">
                        <NavLink to="/tickets" className="nav-link">
                            Vé rao bán
                        </NavLink>
                        <NavLink to="/community" className="nav-link">
                            Cộng đồng
                        </NavLink>
                    </nav>

                    {/* Nhóm actions */}
                    <div className="actions">
                        {user ? (
                            <span className="pill">{user.email}</span>
                        ) : (
                            <Link to="/login" className="btn-outline">
                                Đăng nhập/Đăng ký
                            </Link>
                        )}

                        {/* TCamper */}
                        <Link to="/tcamper" className="btn-primary">
                            <FaTicketAlt />
                            TCamper
                        </Link>

                        {/* Tin nhắn */}
                        <Link to="/messages" className="icon-btn" aria-label="Tin nhắn">
                            <FaRegCommentAlt />
                        </Link>

                        {/* Profile */}
                        {user && (
                            <Link
                                to={user.role === "buyer" ? "/account/profile" : "/camper/profile"}
                                className="icon-btn"
                                aria-label="Trang cá nhân"
                            >
                                <FaRegUserCircle />
                            </Link>
                        )}
                    </div>

                    {/* Dropdown ngôn ngữ */}
                    <div className="dropdown" ref={dropdownRef}>
                        <button
                            className="icon-btn dropdown-toggle"
                            onClick={() => setOpen((o) => !o)}
                            aria-label="Chọn ngôn ngữ"
                        >
                            <img src="/flags/vn.png" alt="" className="flag-icon" />
                            <span className="arrow">▼</span>
                        </button>

                        {open && (
                            <div className="dropdown-menu">
                                <button onClick={clearAuth}>
                                    <FaSignOutAlt style={{ marginRight: "6px" }} />
                                    Đăng xuất
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
