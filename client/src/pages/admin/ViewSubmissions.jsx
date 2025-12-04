import React, { useEffect, useState } from "react";

export default function ViewSubmissions(){
  const [subs, setSubs] = useState([]);
  useEffect(()=> {
    (async ()=> {
      const res = await fetch("http://localhost:5000/api/submissions").then(r=>r.json()).catch(()=>({submissions:[]}));
      setSubs(res.submissions || []);
    })();
  }, []);
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-3">Submissions</h2>
      <div className="space-y-3">
        {subs.map(s => (
          <div key={s._id} className="p-3 bg-white/60 dark:bg-slate-800/60 rounded border">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{s.studentName || s.studentEmail}</div>
                <div className="text-sm text-slate-500 dark:text-slate-300">{new Date(s.createdAt).toLocaleString()}</div>
              </div>
              <div>
                <a className="text-indigo-600" href={`http://localhost:5000/${s.filePath}`} target="_blank" rel="noreferrer">View</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}