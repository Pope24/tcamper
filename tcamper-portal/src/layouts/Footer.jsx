
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* ===== Top grid ===== */}
                <div className="footer-grid">

                    {/* Cột 1: Khách hàng */}
                    <div className="footer-col">
                        <h4 className="footer-title">Khách hàng</h4>
                        <ul className="footer-list">
                            <li><Link to="/terms" className="footer-link">Điều khoản sử dụng</Link></li>
                            <li><Link to="/guide-rent" className="footer-link">Hướng dẫn thuê camper</Link></li>
                        </ul>
                    </div>

                    {/* Cột 2: Về TCamper */}
                    <div className="footer-col">
                        <h4 className="footer-title">Về TCamper</h4>
                        <ul className="footer-list">
                            <li><Link to="/regulation" className="footer-link">Quy chế hoạt động</Link></li>
                            <li><Link to="/privacy" className="footer-link">Chính sách bảo mật thông tin</Link></li>
                            <li><Link to="/dispute" className="footer-link">Cơ chế giải quyết tranh chấp/ khiếu nại</Link></li>
                            <li><Link to="/payment-security" className="footer-link">Chính sách bảo mật thanh toán</Link></li>
                            <li><Link to="/refund" className="footer-link">Chính sách hoàn trả</Link></li>
                            <li><Link to="/payment-methods" className="footer-link">Phương thức thanh toán</Link></li>
                        </ul>
                    </div>

                    {/* Cột 3: Liên hệ */}
                    <div className="footer-col">
                        <h4 className="footer-title">Hotline</h4>
                        <p className="footer-hotline">
                            <a href="tel:19002727" className="footer-link phone">1900.2727</a>
                        </p>
                        <p className="footer-note">Từ thứ 2 - chủ nhật (8:00 - 22:00)</p>

                        <h4 className="footer-title space-top">Email</h4>
                        <p><a href="mailto:tcampersupport@site.vn" className="footer-link">tcampersupport@site.vn</a></p>

                        <h4 className="footer-title space-top">Văn phòng</h4>
                        <address className="footer-address">
                            Tầng 2 - R5, Royal City, Nguyễn Trãi, Thanh Xuân, Hà Nội.
                        </address>
                    </div>
                </div>

                {/* ===== Company info + certification ===== */}
                <div className="footer-company">
                    <div className="company-text">
                        <h4 className="company-name">Công Ty TNHH TCamper</h4>
                        <p>Đại diện theo pháp luật: Lê Văn Chính</p>
                        <p>Giấy chứng nhận đăng ký doanh nghiệp số: 0122334677, cấp lần đầu ngày 29/06/2025 bởi Sở Kế Hoạch và Đầu Tư TP. Hà Nội</p>
                        <p>Hotline: 1900.2727</p>
                    </div>

                    <div className="company-cert">
                        {/* Đặt ảnh chứng nhận vào public/cert-bct.png hoặc đổi đường dẫn */}
                        <img src="/cert-bct.png" alt="Đã đăng ký Bộ Công Thương" />
                    </div>
                </div>

                {/* ===== Divider ===== */}
                <div className="footer-line" />

                {/* ===== Bottom bar ===== */}
                <div className="footer-bottom">
                    <div className="footer-brand">
                        <img src="/Logo.png" alt="TCamper" />
                    </div>
                    <div className="footer-copy">
                        All rights reserved 2025 by Tcamper
                    </div>
                </div>
            </div>
        </footer>
    );
}
