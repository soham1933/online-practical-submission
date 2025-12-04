import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { connectSocket } from "../../../../server/utils/socket";

useEffect(()=>{
  const s = connectSocket();
  s.on('submission:created', (d)=> { /* update state / show toast */ });
  s.on('submission:updated', (d)=> { /* update state */ });
  s.on('assignment:created', (a)=> { /* update state */ });
  return () => { s.off('submission:created'); s.off('submission:updated'); s.off('assignment:created'); };
},[]);
export default function TeacherDashboard(){
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Teacher Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/teacher/evaluate" className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">Evaluate Submissions</Link>
        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">Assigned Practicals</div>
        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">Reports</div>
      </div>
    </div>
  );
}