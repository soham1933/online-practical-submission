import React, { useState } from "react";

export default function Register(){
  const [form, setForm] = useState({ name:"", email:"", password:"" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:5000/api/auth/register", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) });
      alert("Registered - you can login now");
    } catch (err) {
      alert("Failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-[calc(100vh-64px)]">
      <div className="w-full max-w-md p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-lg border">
        <h2 className="text-xl font-semibold mb-4">Register</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-3 rounded border" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
          <input className="w-full p-3 rounded border" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
          <input type="password" className="w-full p-3 rounded border" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
          <button className="w-full py-2 bg-indigo-600 text-white rounded">Register</button>
        </form>
      </div>
    </div>
  );
}