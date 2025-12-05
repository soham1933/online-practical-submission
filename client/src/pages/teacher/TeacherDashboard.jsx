import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { connectSocket } from "../../utils/socket";

export default function TeacherDashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const s = connectSocket();

    s.on("submission:created", (d) =>
      setEvents((prev) => [`New Submission: ${d._id}`, ...prev])
    );

    s.on("submission:updated", (d) =>
      setEvents((prev) => [`Submission Updated: ${d._id}`, ...prev])
    );

    s.on("assignment:created", (a) =>
      setEvents((prev) => [`New Assignment: ${a.title}`, ...prev])
    );

    return () => {
      s.off("submission:created");
      s.off("submission:updated");
      s.off("assignment:created");
    };
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Teacher Dashboard</h1>

      {/* Main actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Link
          to="/teacher/evaluate"
          className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border"
        >
          Evaluate Submissions
        </Link>

        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">
          Assigned Practicals
        </div>

        <div className="p-4 rounded-lg bg-white/60 dark:bg-slate-800/60 border">
          Reports
        </div>
      </div>

      {/* Realtime events feed */}
      <div className="p-4 rounded bg-white/60 dark:bg-slate-800/60 border">
        <h2 className="font-semibold mb-2">Realtime Updates</h2>
        {events.length === 0 && (
          <p className="text-sm text-slate-500">No updates yet...</p>
        )}
        {events.map((e, i) => (
          <div key={i} className="text-sm text-indigo-700 dark:text-indigo-300">
            • {e}
          </div>
        ))}
      </div>
    </div>
  );
}
