import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBooking } from "../../../context/BookingContext";
import "./SeatSelection.css";
import API from "../../../api/api"; // axios instance
import { getCurrentUser } from "../../../utils/auth";
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function SeatSelection() {
    const { id } = useParams();
    const user = getCurrentUser();
    const navigate = useNavigate();
    const { seats, setSeats } = useBooking();
    const [error, setError] = useState(null);
    const [concert, setConcert] = useState(null);

    useEffect(() => {
        API.get(`/concert/${id}`)
            .then((res) => {
                console.log("✅ API Concert:", res.data);
                setConcert(res.data);
            })
            .catch((err) => {
                console.warn("⚠️ API lỗi:", err.message);
            });
    }, [id]);

    if (!concert) return <p>⏳ Đang tải dữ liệu...</p>;

    const toggleSelect = (ticket) => {
        const exists = seats.find((s) => s.id === ticket.id);
        if (exists) {
            setSeats(seats.filter((s) => s.id !== ticket.id));
        } else {
            setSeats([
                ...seats,
                { id: ticket.id, eventId: id, tier: ticket.nameSeat, qty: 1, price: ticket.price },
            ]);
        }
    };

    const handleChooseTicket = () => {
        if (!seats.length) {
            setError("Vui lòng chọn ít nhất 1 vé trước khi tiếp tục!");
            return;
        }
        if (!user) {
            setError("Vui lòng đăng nhập để tiếp tục");
            return;
        }
        navigate("/booking/info");
    };

    // --- Xử lý tickets ---
    const standing = concert.tickets
        .filter((t) => t.typeSeatName === "Standing")
        .sort((a, b) => a.priorityOrder - b.priorityOrder);

    const seated = concert.tickets
        .filter((t) => t.typeSeatName === "Seated")
        .sort((a, b) => a.priorityOrder - b.priorityOrder);

    // Lọc ra các hạng vé duy nhất và sắp xếp
    const uniqueTickets = Array.from(new Map(concert.tickets.map(t => [t.nameSeat, t])).values())
        .sort((a, b) => a.priorityOrder - b.priorityOrder);

    const uniqueStanding = uniqueTickets.filter(t => t.typeSeatName === "Standing");
    const uniqueSeated = uniqueTickets.filter(t => t.typeSeatName === "Seated");

    // Phân chia khu vực Standing theo logic 4-2 (4 khu trên và 2 khu dưới gốc)
    const standingTop = standing.slice(0, 4);
    const standingBottom = standing.slice(4); // Lấy 2 khu cuối cùng

    // Mở rộng standingBottom từ 2 khu lên 4 khu để hiển thị 2-FOH-2
    const standingBottomExpanded = [
        standingBottom[0] ? {...standingBottom[0], id: standingBottom[0].id + '-L1'} : null,
        standingBottom[0] ? {...standingBottom[0], id: standingBottom[0].id + '-L2'} : null,
        standingBottom[1] ? {...standingBottom[1], id: standingBottom[1].id + '-R1'} : null,
        standingBottom[1] ? {...standingBottom[1], id: standingBottom[1].id + '-R2'} : null,
    ].filter(Boolean);
    
    // 2 khu bên trái FOH
    const standingBottomLeft = standingBottomExpanded.slice(0, 2);
    // 2 khu bên phải FOH
    const standingBottomRight = standingBottomExpanded.slice(2);
    
    // Hàm format tiền tệ Việt Nam Đồng (chỉ hiển thị dấu phân cách hàng nghìn)
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN').format(amount).replace(/\s/g, '.');
    };

    return (
        <div className="seat-page">
            {/* Stage */}
            <Row className="justify-content-center mb-4">
                <Col xs="auto">
                    <div className="stage">STAGE</div>
                </Col>
            </Row>

            {/* Standing (trước FOH - 4 khu) */}
            <Row className="seat-row standing justify-content-center g-3 mb-4">
                {standingTop.map((t) => (
                    <Col xs={3} sm={3} md={2} key={t.id}>
                        <div
                            className={`area standing ${seats.some((s) => s.id === t.id) ? "selected" : ""}`}
                            onClick={() => toggleSelect(t)}
                        >
                            <p>[{t.typeSeatName}]</p>
                            <strong>{t.nameSeat}</strong>
                        </div>
                    </Col>
                ))}
            </Row>

            {/* FOH và Standing (hai bên FOH - 4 khu) */}
            <Row className="seat-row foh-row standing-extended justify-content-center align-items-center g-3 mb-4">
                {/* 2 Khu Standing bên trái FOH */}
                {standingBottomLeft.map((t) => (
                    <Col xs={3} sm={3} md={2} key={t.id}>
                        <div
                            className={`area standing ${seats.some((s) => s.id === t.id.replace('-L1', '').replace('-L2', '').replace('-R1', '').replace('-R2', '')) ? "selected" : ""}`}
                            onClick={() => toggleSelect(t)}
                        >
                            <p>[{t.typeSeatName}]</p>
                            <strong>{t.nameSeat}</strong>
                        </div>
                    </Col>
                ))}

                {/* FOH Area */}
                <Col xs="auto" className="mx-3">
                    <div className="foh">FOH</div>
                </Col>

                {/* 2 Khu Standing bên phải FOH */}
                {standingBottomRight.map((t) => (
                    <Col xs={3} sm={3} md={2} key={t.id}>
                        <div
                            className={`area standing ${seats.some((s) => s.id === t.id.replace('-L1', '').replace('-L2', '').replace('-R1', '').replace('-R2', '')) ? "selected" : ""}`}
                            onClick={() => toggleSelect(t)}
                        >
                            <p>[{t.typeSeatName}]</p>
                            <strong>{t.nameSeat}</strong>
                        </div>
                    </Col>
                ))}
            </Row>

            {/* Seated */}
            <Row className="seat-row seated justify-content-center g-3 mb-5">
                {seated.map((t) => (
                    <Col xs={4} sm={3} md={2} key={t.id}>
                        <div
                            className={`area seated ${seats.some((s) => s.id === t.id) ? "selected" : ""}`}
                            onClick={() => toggleSelect(t)}
                        >
                            <p>[{t.typeSeatName}]</p>
                            <strong>{t.nameSeat}</strong>
                        </div>
                    </Col>
                ))}
            </Row>

            {/* Concert Info + Ticket Pricing List + Button */}
            <Row className="justify-content-center">
                <Col xs={12} md={8} lg={6}>
                    <Card className="ticket-pricing bg-dark text-white p-4">
                        <Card.Body>
                            <h2 className="mb-3">{concert.title}</h2>
                            <div className="info-bar mb-4">
                                <span className="d-block">📍 {concert.address}</span>
                                <span>📅 {new Date(concert.eventOpenTime).toLocaleString("vi-VN")}</span>
                            </div>

                            {/* DANH SÁCH HẠNG VÉ */}
                            <div className="seat-list-table-layout mb-4">
                            {uniqueStanding.length > 0 && (
                                <>
                                    <h3 className="list-title text-center mb-4">STANDING</h3>
                                    <div className="list-group-table">
                                        {uniqueStanding.map((t) => (
                                            <div key={t.id} className="d-flex justify-content-between p-2 fs-5 border-bottom">
                                                <span className="seat-name-col">{t.nameSeat.toUpperCase().trim()}</span>
                                                <span className="seat-price-col">{formatCurrency(t.price)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {uniqueSeated.length > 0 && (
                                <>
                                    <h3 className="list-title text-center mt-4 mb-4">SEATED</h3>
                                    <div className="list-group-table">
                                        {uniqueSeated.map((t) => (
                                            <div key={t.id} className="d-flex justify-content-between p-2 fs-5 border-bottom">
                                                <span className="seat-name-col">{t.nameSeat.toUpperCase().trim()}</span>
                                                <span className="seat-price-col">{formatCurrency(t.price)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                            {error && (
                                <div className="field-error">{error}</div>
                            )}
                            <Button variant="primary" size="lg" className="w-100 btn-primary" onClick={handleChooseTicket}>
                                Chọn vé
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}