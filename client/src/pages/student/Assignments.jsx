import React, { useEffect, useState } from "react";
import { connectSocket } from "../../../../server/utils/socket";

export default function Assignments(){
  const [assignments, setAssignments] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({}); // { assignmentId: File }

  useEffect(()=> {
    (async ()=> {
      const res = await fetch("http://localhost:5000/api/assignments", { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }).then(r=>r.json()).catch(()=>({assignments:[]} ));
      setAssignments(res.assignments || []);
    })();
    const s = connectSocket();
    s.on('assignment:created', a => setAssignments(prev=>[a, ...prev]));
    s.on('submission:updated', (sub) => {
      // optional: update UI if needed
      console.log('submission updated', sub);
    });
    return ()=> {
      s.off('assignment:created');
      s.off('submission:updated');
    };
  },[]);

  const handleFileChange = (assignmentId, file) => setSelectedFiles(prev => ({...prev, [assignmentId]: file}));

  const handIn = async (assignmentId) => {
    const file = selectedFiles[assignmentId];
    if (!file) return alert("Choose a file");
    const fd = new FormData();
    fd.append("files", file);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    fd.append("studentEmail", user.email || "");
    fd.append("studentName", user.name || "");
    fd.append("assignmentId", assignmentId);

    const res = await fetch("http://localhost:5000/api/submissions/upload", { method: "POST", body: fd }).then(r=>r.json());
    if (res.success) {
      alert("Submitted successfully");
      // clear selected file
      setSelectedFiles(prev=>{ const copy = {...prev}; delete copy[assignmentId]; return copy; });
    } else alert("Submit failed: " + (res.message||""));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Assignments</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {assignments.map(a => (
          <div key={a._id} className="p-4 bg-white/60 dark:bg-slate-800/60 rounded border">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{a.title}</div>
                <div className="text-sm text-slate-500">{a.description}</div>
              </div>
              <div className="text-sm text-slate-500">Due: {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : "—"}</div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <input type="file" onChange={e => handleFileChange(a._id, e.target.files[0])} />
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => handIn(a._id)}>Hand in</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
