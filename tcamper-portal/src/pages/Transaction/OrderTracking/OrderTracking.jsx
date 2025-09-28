import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./OrderTracking.css";

export default function OrderTracking() {
    const { id } = useParams();
    const navigate = useNavigate();


    // Mock order (sau này thay API)
    const mockOrders = {
        "101": {
            concert: "XOAY TRÒN CONCERT [HOÀNG DŨNG]",
            customerName: "Dương Minh Hằng",
            customerCode: "6650897043",
            createdAt: "26 tháng 6, 2025",
            location: "Cung điền kinh Mỹ Đình, Hà Nội",
            deposit: "1.249.000",
            status: "Đã cọc",
            steps: [
                {
                    title: "Xác nhận đơn hàng",
                    description: "Đã được xác nhận vào 27 tháng 6, 2025",
                    done: true,
                },
                {
                    title: "Đặt cọc đơn hàng",
                    description: "Bạn sẽ được hoàn lại cọc khi hoàn tất đơn hàng",
                    done: true,
                },
                {
                    title: "Đang giao dịch",
                    description: "Vui lòng upload ảnh chụp màn hình/ảnh thực tế quá trình giao dịch",
                    done: true,
                    uploads: [],
                },
                {
                    title: "Giao dịch thành công",
                    description: "Vui lòng upload hình ảnh mã QR vé",
                    done: false,
                    uploads: [],
                },
                {
                    title: "Hệ thống xác nhận vé hợp lệ",
                    description: "Vé được xác nhận trong vòng 1 tiếng kể từ khi upload",
                    done: false,
                },
                {
                    title: "Hoàn tất giao dịch",
                    description: "Số tiền cọc và phí camp sẽ được chuyển vào ví TCamper của bạn",
                    done: false,
                },
            ],
        },
    };

    const order = mockOrders[id] || null;

    // State riêng cho uploads
    const [uploads, setUploads] = useState({
        2: ["/sontung.png", "/sontung.png"], // step "Đang giao dịch"
        3: [], // step "Giao dịch thành công"
    });

    if (!order) return <div>Không tìm thấy đơn hàng #{id}</div>;

    const handleUpload = (stepIndex, e) => {
        const file = e.target.files[0];
        if (!file) return;
        const newUrl = URL.createObjectURL(file); // preview tạm
        setUploads((prev) => ({
            ...prev,
            [stepIndex]: [...(prev[stepIndex] || []), newUrl],
        }));
    };

    return (
        <div className="order-page">
            {/* --- Thông tin đơn hàng --- */}
            <div className="order-header">
                <div className="order-header-top">
                    <h2>{order.concert}</h2>
                    <p className="order-location">📍 {order.location}</p>
                </div>

                <div className="order-meta">
                    <p><b>Người tạo đơn:</b> {order.customerName}</p>
                    <p><b>Mã khách hàng:</b> {order.customerCode}</p>
                    <p><b>Ngày tạo đơn:</b> {order.createdAt}</p>
                </div>

                <div className="order-status">
                    <div className="status">{order.status}</div>
                    <div className="deposit-wrap">
                        <div className="deposit">{order.deposit} đ</div>
                        <div className="deposit-note">(Vui lòng kiểm phí cọc đã nhận trong ví TCamper)</div>
                    </div>
                </div>
            </div>

            {/* --- Tiến trình đơn hàng --- */}
            <div className="order-steps">
                <h3>Tiến trình đơn hàng</h3>
                {order.steps.map((step, idx) => (
                    <div key={idx} className={`order-step ${step.done ? "done" : "pending"}`}>
                        <div className="step-main">
                            <div className="step-info">
                                <h4>{step.title}</h4>
                                <p>{step.description}</p>
                            </div>
                            <div className="step-status">{step.done ? "✔" : "○"}</div>
                        </div>

                        {/* Upload box nếu có */}
                        {step.uploads !== undefined && (
                            <div className="step-uploads">
                                {(uploads[idx] || []).map((img, i) => (
                                    <img key={i} src={img} alt="upload" className="upload-img" />
                                ))}
                                <label className="upload-btn">
                                    +
                                    <input
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onChange={(e) => handleUpload(idx, e)}
                                    />
                                </label>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* --- Footer --- */}
            <div className="order-footer">
                <button className="go-wallet" onClick={() => navigate("/transaction/wallet")}>
                    Đi tới ví TCamper
                </button>
            </div>
        </div>
    );
}
