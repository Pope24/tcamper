import { useNavigate } from "react-router-dom";
import "./Wallet.css";

export default function Wallet() {
    const navigate = useNavigate();

    // Mock data ví (sau này thay bằng API)
    const walletData = {
        balance: 3700000,
        currency: "VND",
        actions: [
            { label: "Lịch sử giao dịch", path: "/transaction/history" },
            { label: "Tổng doanh thu thực tế", path: "/transaction/revenue" },
            { label: "Số dư đang chờ nhận", path: "/transaction/pending" },
            { label: "Khóa ví tạm thời", path: "/transaction/lock" },
        ],
    };

    return (
        <div className="wallet-page">
            {/* --- Header --- */}
            <div className="wallet-header">
                <button className="back-btn" onClick={() => navigate(-1)}>«</button>
                <h2>Ví TCamper</h2>
                <div className="logo">TCamper</div>
            </div>

            <div className="wallet-content">
                {/* --- Thông tin số dư --- */}
                <div className="wallet-balance-card">
                    <p className="wallet-title">Số dư ví TCamper</p>
                    <h3 className="wallet-balance">
                        {walletData.balance.toLocaleString()} {walletData.currency}
                    </h3>

                    <div className="wallet-actions">
                        <button className="wallet-btn" onClick={() => navigate("/transaction/deposit")}>
                            Nạp tiền
                        </button>
                        <button className="wallet-btn" onClick={() => navigate("/transaction/withdraw")}>
                            Rút tiền
                        </button>
                    </div>

                    <button
                        className="wallet-deposit-btn"
                        onClick={() => navigate("/transaction/order-tracking/101")}
                    >
                        Đặt cọc đơn hàng
                    </button>
                </div>

                {/* --- Menu chức năng --- */}
                <div className="wallet-menu">
                    {walletData.actions.map((item, idx) => (
                        <div
                            key={idx}
                            className="wallet-menu-item"
                            onClick={() => navigate(item.path)}
                        >
                            <span>{item.label}</span>
                            <span className="arrow">›</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
