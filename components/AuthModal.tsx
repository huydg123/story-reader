"use client";

import { useEffect, useState } from "react";
import { loginUser, registerUser } from "@/lib/storage";

interface AuthModalProps {
  open: boolean;
  initialMode?: "login" | "register";
  onClose: () => void;
}

export function AuthModal({
  open,
  initialMode = "login",
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      const res = loginUser(email, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onClose();
    } else {
      const res = registerUser(username, email, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="auth-modal-title"
            className="font-sans text-xl font-bold text-[var(--text-main)]"
          >
            {mode === "login" ? "Đăng nhập" : "Đăng ký tài khoản"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]"
          >
            ✕
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-[var(--bg-subtle)] mb-5">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-1.5 text-sm font-medium rounded transition-colors ${
              mode === "login"
                ? "bg-[var(--bg-surface)] text-[var(--text-main)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`py-1.5 text-sm font-medium rounded transition-colors ${
              mode === "register"
                ? "bg-[var(--bg-surface)] text-[var(--text-main)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            Đăng ký
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label
                htmlFor="auth-username"
                className="block text-xs font-medium text-[var(--text-muted)] mb-1"
              >
                Tên hiển thị
              </label>
              <input
                id="auth-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ví dụ: Minh Quân"
                className="w-full px-3 py-2 text-sm rounded-md bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-[var(--text-muted)] mb-1"
            >
              {mode === "login" ? "Email hoặc tên đăng nhập" : "Email"}
            </label>
            <input
              id="auth-email"
              type={mode === "register" ? "email" : "text"}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@example.com"
              className="w-full px-3 py-2 text-sm rounded-md bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-medium text-[var(--text-muted)] mb-1"
            >
              Mật khẩu
            </label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ít nhất 4 ký tự"
              className="w-full px-3 py-2 text-sm rounded-md bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 bg-red-500/10 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors"
          >
            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
          </button>
        </form>

        <p className="text-[11px] text-[var(--text-muted)] text-center mt-4">
          Tài khoản được lưu cục bộ trên trình duyệt để bạn trải nghiệm tủ sách và lịch sử đọc.
        </p>
      </div>
    </div>
  );
}
