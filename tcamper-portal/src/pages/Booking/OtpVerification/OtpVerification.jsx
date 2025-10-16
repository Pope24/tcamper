// src/components/ConfirmPaymentModal.jsx
import { useEffect, useMemo, useRef, useState } from "react";

export default function ConfirmPaymentModal({ open, onClose, onSuccess, length = 6, ttlSec = 300 }) {
    const [vals, setVals] = useState(Array(length).fill(""));
    const [left, setLeft] = useState(ttlSec);
    const refs = useRef([]);

    // mở modal → reset & start timer
    useEffect(() => {
        if (!open) return;
        setVals(Array(length).fill(""));
        setLeft(ttlSec);
        const id = setInterval(() => setLeft((s) => (s ? s - 1 : 0)), 1000);
        return () => clearInterval(id);
    }, [open, length, ttlSec]);

    useEffect(() => { if (open) refs.current[0]?.focus(); }, [open]);

    const code = useMemo(() => vals.join(""), [vals]);
    const full = code.length === length;
    const mm = String(Math.floor(left / 60)).padStart(2, "0");
    const ss = String(left % 60).padStart(2, "0");

    const setDigit = (i, v) => {
        const d = v.replace(/\D/g, "").slice(-1);
        setVals((p) => { const n = [...p]; n[i] = d; return n; });
        if (d && i < length - 1) refs.current[i + 1]?.focus();
    };

    const onKey = (i, e) => {
        if (e.key === "Backspace" && !vals[i] && i) refs.current[i - 1]?.focus();
        if (e.key === "ArrowLeft" && i) refs.current[i - 1]?.focus();
        if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
    };

    const onPaste = (e) => {
        const s = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
        if (!s) return;
        e.preventDefault();
        const arr = s.split("");
        setVals((p) => p.map((_, i) => arr[i] ?? ""));
        refs.current[Math.min(arr.length, length - 1)]?.focus();
    };

    const resend = () => {
        setVals(Array(length).fill("")); setLeft(ttlSec); refs.current[0]?.focus();
        // TODO: call resend API
    };

    const confirm = () => { if (full) onSuccess?.(code); /* TODO: verify API */ };

    if (!open) return null;

    return (
        <div className="otp-overlay" role="dialog" aria-modal="true">
            <div className="otp-modal">
                <button className="otp-close" onClick={onClose} aria-label="Đóng">×</button>

                <h2>Nhập mã OTP</h2>
                <p>Mã OTP đã gửi tới số điện thoại của bạn</p>
                <div className="otp-timer">{mm}:{ss}</div>

                <div className="otp-inputs" onPaste={onPaste}>
                    {vals.map((v, i) => (
                        <input
                            key={i}
                            ref={(el) => (refs.current[i] = el)}
                            value={v}
                            onChange={(e) => setDigit(i, e.target.value)}
                            onKeyDown={(e) => onKey(i, e)}
                            inputMode="numeric"
                            maxLength={1}
                            autoComplete="one-time-code"
                        />
                    ))}
                </div>

                <button className="btn-primary" onClick={confirm} disabled={!full || left === 0}>
                    Xác nhận thanh toán
                </button>
                <button className="otp-resend" onClick={resend} disabled={left === 0}>Gửi lại mã</button>
            </div>
        </div>
    );
}
