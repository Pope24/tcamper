import React from "react";
import { createPortal } from "react-dom";

const ConfirmPaymentModal = ({ open, onClose, onConfirm, info, loading }) => {
    if (!open) return null;

    return createPortal(
        <div className="modal fade show" style={{ display: "block", zIndex: 1040 }}>
            <div className="modal-backdrop fade show" style={{
                display: "block",
                zIndex: 1050,
            }}></div>
            <div className="modal-dialog modal-dialog-centered" style={{ zIndex: 1060 }}>
                <div className="modal-content shadow">
                    <div className="modal-header">
                        <h5 className="modal-title">Xác nhận thanh toán</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-2 d-flex justify-content-between">
                            <span><strong>Loại vé:</strong></span>
                            <span>{info?.ticketType}</span>
                        </div>
                        <div className="mb-2 d-flex justify-content-between">
                            <span><strong>Phương thức:</strong></span>
                            <span>{info?.methodLabel}</span>
                        </div>
                        <div className="mb-3 d-flex justify-content-between">
                            <span><strong>Tổng tiền:</strong></span>
                            <span className="fw-bold text-danger">{info?.total}</span>
                        </div>
                        <p className="text-muted small mb-0 text-center">
                            Bạn có chắc chắn muốn thanh toán giao dịch này không?
                        </p>
                    </div>
                    <div className="d-flex justify-content-center align-items-center p-3">
                        <button
                            type="button"
                            className="btn btn-primary me-2"
                            onClick={onConfirm}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Đang xử lý...
                                </>
                            ) : (
                                "Xác nhận"
                            )}
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Hủy
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ConfirmPaymentModal;
