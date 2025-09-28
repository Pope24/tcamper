// utils/auth.js

export function getCurrentUser() {
    const raw = localStorage.getItem("user") || sessionStorage.getItem("user");
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!raw || !token) return null;

    try {
        const user = JSON.parse(raw);
        // Đảm bảo user có role (buyer/camper) thì mới trả về
        return user && user.role ? user : null;
    } catch {
        return null;
    }
}

export function setAuth({ user, token, remember = true }) {
    const store = remember ? localStorage : sessionStorage;
    store.setItem("token", token);
    store.setItem("user", JSON.stringify(user));
    // báo cho UI cập nhật ngay nếu không reload
    window.dispatchEvent(new Event("auth:changed"));
}

export function clearAuth() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    window.dispatchEvent(new Event("auth:changed"));
}

export function isLoggedIn() {
    return !!(localStorage.getItem("token") || sessionStorage.getItem("token"));
}
