// src/components/OTPModal.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import "./OTPModal.css";


export default function OTPModal({ open, onClose, onSuccess, length = 6, ttlSec = 300 }) {
    // ✅ Hooks luôn được gọi ở đầu, không phụ thuộc vào if
    const [digits, setDigits] = useState(Array(length).fill(""));
    const [left, setLeft] = useState(ttlSec);
    const refs = useRef([]);

    // reset khi mở modal
    useEffect(() => {
        if (!open) return;
        setDigits(Array(length).fill(""));
        setLeft(ttlSec);
        const id = setInterval(() => setLeft((s) => Math.max(s - 1, 0)), 1000);
        return () => clearInterval(id);
    }, [open, length, ttlSec]);

    // focus ô đầu tiên khi mở
    useEffect(() => {
        if (open) refs.current[0]?.focus();
    }, [open]);

    const code = useMemo(() => digits.join(""), [digits]);
    const done = code.length === length;
    const mm = String((left / 60) | 0).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");

    const put = (i, val) => {
        const d = val.replace(/\D/g, "").slice(-1); // chỉ lấy 1 số
        setDigits((prev) => {
            const next = [...prev];
            next[i] = d;
            return next;
        });
        if (d && i < length - 1) refs.current[i + 1]?.focus();
    };

    const key = (i, e) => {
        if (e.key === "Backspace" && !digits[i] && i) refs.current[i - 1]?.focus();
        if (e.key === "ArrowLeft" && i) refs.current[i - 1]?.focus();
        if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
    };

    const resend = () => {
        setDigits(Array(length).fill(""));
        setLeft(ttlSec);
        refs.current[0]?.focus();
        // TODO: gọi API resend OTP
    };

    const confirm = () => {
        if (!done || left === 0) return;
        // TODO: gọi API verify OTP
        onSuccess?.(code);
    };

    // ✅ Sau khi khai báo hooks xong mới check open
    if (!open) return null;

    return (
        <div className="otp-overlay" role="dialog" aria-modal="true">
            <div className="otp-modal">
                <button className="otp-close" onClick={onClose} aria-label="Đóng">×</button>

                <h2>Nhập mã OTP</h2>
                <p>Mã đã gửi tới số điện thoại của bạn</p>
                <div className="otp-timer">{mm}:{ss}</div>

                <div className="otp-inputs">
                    {digits.map((v, i) => (
                        <input
                            key={i}
                            ref={(el) => (refs.current[i] = el)}
                            value={v}
                            onChange={(e) => put(i, e.target.value)}
                            onKeyDown={(e) => key(i, e)}
                            inputMode="numeric"
                            maxLength={1}
                            autoComplete="one-time-code"
                        />
                    ))}
                </div>

                <button className="btn-primary" onClick={confirm} disabled={!done || left === 0}>
                    Xác nhận thanh toán
                </button>
                <button className="otp-resend" onClick={resend} disabled={left === 0}>
                    Gửi lại mã
                </button>
            </div>
        </div>
    );
}
