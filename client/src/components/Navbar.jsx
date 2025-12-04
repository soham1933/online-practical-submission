import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-xl font-semibold text-slate-900 dark:text-white">PracticalHub</Link>
      </div>

      <div className="flex items-center space-x-3">
        <button onClick={toggle} aria-label="Toggle theme" className="p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700">
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {user ? (
          <>
            <span className="text-sm text-slate-700 dark:text-slate-200">Hi, {user.name || user.email}</span>
            <button className="ml-2 px-3 py-1 rounded-md bg-indigo-600 text-white" onClick={() => { logout(); nav("/login"); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="px-3 py-1 rounded-md border">Login</Link>
            <Link to="/register" className="px-3 py-1 rounded-md border">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}