import React, { useState } from "react";

export default function CreateAssignment(){
  const [form, setForm] = useState({ title:'', description:'', dueDate:'' });

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/assignments", {
      method:'POST',
      headers:{ 'Content-Type':'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: JSON.stringify(form)
    }).then(r=>r.json());
    if (res.success) alert('Created');
    else alert('Failed: '+res.message);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-3">Create Assignment</h2>
      <form onSubmit={submit} className="space-y-3 max-w-lg">
        <input className="w-full p-2 border rounded" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
        <textarea className="w-full p-2 border rounded" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required />
        <input type="date" className="w-full p-2 border rounded" value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} />
        <button className="py-2 px-4 bg-indigo-600 text-white rounded">Create</button>
      </form>
    </div>
  );
}
