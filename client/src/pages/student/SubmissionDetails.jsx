import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function SubmissionDetails(){
  const { id } = useParams();
  const [sub, setSub] = useState(null);
  useEffect(()=> {
    (async ()=> {
      const res = await fetch(`http://localhost:5000/api/submissions/${id}`).then(r=>r.json()).catch(()=>null);
      setSub(res?.submission || null);
    })();
  },[id]);
  if (!sub) return <div className="p-6">Submission not found</div>;
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Submission Details</h2>
      <pre className="mt-4 p-4 bg-white/60 dark:bg-slate-800/60 rounded border">{JSON.stringify(sub, null, 2)}</pre>
    </div>
  );
}