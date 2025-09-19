import React, { useState } from "react";
import "../Authpage.css"; // <-- อยู่ที่ src/auth.css

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const toggleMode = () => {
    setIsLogin((v) => !v);
    setForm({ username: "", email: "", password: "", confirm: "" });
    setError("");
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault(); // กันหน้ารีเฟรช
    setError("");

    // ตรวจค่าพื้นฐาน
    if (!form.email || !form.password) {
      setError("กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }
    if (!isLogin) {
      if (!form.username) return setError("กรุณากรอกชื่อผู้ใช้");
      if (form.password !== form.confirm)
        return setError("รหัสผ่านยืนยันไม่ตรงกัน");
    }

    // TODO: แทนที่ด้วยการเรียก API จริง
    console.log(isLogin ? "LOGIN" : "REGISTER", form);
    alert(isLogin ? "เข้าสู่ระบบสำเร็จ (mock)" : "สมัครสมาชิกสำเร็จ (mock)");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-brand">
          {isLogin ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
        </h1>

        <form className="space-y-4" onSubmit={onSubmit}>
          {!isLogin && (
            <div>
              <label className="block text-sm text-white/70">ชื่อผู้ใช้</label>
              <input
                name="username"
                type="text"
                placeholder="Username"
                value={form.username}
                onChange={onChange}
                autoComplete="username"
                className="mt-1 w-full rounded-lg border border-white/10 bg-gray-900/70 p-2 text-sm outline-none focus:border-brand"
              />
            </div>
          )}

          <div>
            <label className="block text-sm text-white/70">อีเมล</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={onChange}
              autoComplete="email"
              className="mt-1 w-full rounded-lg border border-white/10 bg-gray-900/70 p-2 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="block text-sm text-white/70">รหัสผ่าน</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="mt-1 w-full rounded-lg border border-white/10 bg-gray-900/70 p-2 text-sm outline-none focus:border-brand"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm text-white/70">ยืนยันรหัสผ่าน</label>
              <input
                name="confirm"
                type="password"
                placeholder="••••••••"
                value={form.confirm}
                onChange={onChange}
                autoComplete="new-password"
                className="mt-1 w-full rounded-lg border border-white/10 bg-gray-900/70 p-2 text-sm outline-none focus:border-brand"
              />
            </div>
          )}

          {error && (
            <p className="rounded-md bg-red-500/15 p-2 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-brand px-4 py-2 font-semibold text-gray-900 hover:bg-cyan-400"
          >
            {isLogin ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          {isLogin ? "ยังไม่มีบัญชี?" : "มีบัญชีอยู่แล้ว?"}{" "}
          <button onClick={toggleMode} className="text-brand hover:underline">
            {isLogin ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
          </button>
        </p>
      </div>
    </div>
  );
}
