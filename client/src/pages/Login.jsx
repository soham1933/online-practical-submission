import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email:"", password:"" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await login(form.email, form.password);
    if (res.success) {
      if (res.user.role === "admin") nav("/admin");
      else if (res.user.role === "teacher") nav("/teacher");
      else nav("/student");
    } else setErr(res.message || "Login failed");
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh-64px)]">
      <div className="w-full max-w-md p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-lg border">
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        {err && <div className="text-red-500 mb-2">{err}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-3 rounded border" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
          <input type="password" className="w-full p-3 rounded border" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
          <button className="w-full py-2 bg-indigo-600 text-white rounded">Login</button>
        </form>
      </div>
    </div>
  );
}