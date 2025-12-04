import React from "react";
import { Link } from "react-router-dom";

export default function StudentDashboard(){
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Student Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/student/upload" className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">Upload Practical</Link>
        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">My Submissions</div>
        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">Progress</div>
      </div>
    </div>
  );
}