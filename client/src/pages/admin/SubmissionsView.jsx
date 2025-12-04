import React, { useEffect, useState } from "react";

export default function SubmissionsView(){
  const [subs, setSubs] = useState([]);
  useEffect(()=> {
    (async ()=> {
      const res = await fetch("http://localhost:5000/api/submissions").then(r=>r.json()).catch(()=>({submissions:[]}));
      setSubs(res.submissions || []);
    })();
  }, []);
  const updateStatus = async (id, status) => {
    const res = await fetch(`http://localhost:5000/api/submissions/${id}/status`, {
      method:'PUT',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}`, 'Content-Type':'application/json' },
      body: JSON.stringify({ status })
    }).then(r=>r.json());
    if (res.success) setSubs(prev=>prev.map(s=>s._id===id?res.submission:s));
  };
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-3">All Submissions</h2>
      <div className="space-y-3">
        {subs.map(s => (
          <div key={s._id} className="p-3 bg-white/60 dark:bg-slate-800/60 rounded border flex justify-between items-center">
            <div>
              <div className="font-semibold">{s.studentName || s.studentEmail}</div>
              <div className="text-sm text-slate-500">{s.assignmentId}</div>
            </div>
            <div className="flex items-center gap-2">
              {s.files?.length>0 && <a className="text-indigo-600" href={`http://localhost:5000/${s.files[0].path}`} target="_blank" rel="noreferrer">View</a>}
              <div className="px-2 py-1 rounded text-sm">{s.status}</div>
              <button onClick={()=>updateStatus(s._id,'checked')} className="px-2 py-1 bg-green-600 text-white rounded">Mark Checked</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
