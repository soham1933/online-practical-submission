import React, { useState } from "react";
import { createPractical } from "../../api/practicalAPI";

export default function CreatePractical(){
  const [form, setForm] = useState({ title:"", description:"" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await createPractical(form);
    if (res.success) { alert("Created"); setForm({ title:"", description:"" }); }
    else alert("Failed");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-3">Create Practical</h2>
      <form onSubmit={submit} className="space-y-3 max-w-lg">
        <input className="w-full p-2 border rounded" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
        <textarea className="w-full p-2 border rounded" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required />
        <button className="py-2 px-4 bg-indigo-600 text-white rounded">Create</button>
      </form>
    </div>
  );
}