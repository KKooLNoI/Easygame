import React from "react";
import { Home, ShoppingCart, History, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";   // << เพิ่มตรงนี้
import "./Gamedashboard.css";

export default function GameDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-950/95 p-6 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-800 grid place-items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg"
              alt="Logo"
              className="h-6"
            />
          </div>
          <span className="text-lg font-bold tracking-tight">LOGO</span>
        </div>

        <nav className="mt-2 flex flex-col gap-4 text-sm">
          <a href="#" className="flex items-center gap-2 hover:text-brand">
            <Home className="h-4 w-4" /> จองโต๊ะ
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-brand">
            <ShoppingCart className="h-4 w-4" /> สั่งอาหาร
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-brand">
            <History className="h-4 w-4" /> ประวัติการใช้งาน
          </a>

          {/* ลิงก์ไปหน้า Auth */}
          <Link to="/auth" className="flex items-center gap-2 hover:text-brand">
            <UserPlus className="h-4 w-4" /> ระบบสมัครสมาชิก
          </Link>
        </nav>
      </aside>

      {/* Main Content เหมือนเดิม */}
      <main className="flex-1 p-6 space-y-8">
        {/* ... โค้ด Promotions + Games ... */}
      </main>
    </div>
  );
}
