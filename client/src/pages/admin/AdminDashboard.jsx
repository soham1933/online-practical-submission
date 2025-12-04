import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { connectSocket } from "../../../../server/utils/socket";

export default function AdminDashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const s = connectSocket();

    s.on("assignment:created", (a) =>
      setEvents((prev) => [`New Assignment: ${a.title}`, ...prev])
    );

    s.on("submission:created", (sub) =>
      setEvents((prev) => [`New Submission: ${sub._id}`, ...prev])
    );

    s.on("submission:updated", (sub) =>
      setEvents((prev) => [`Updated Submission: ${sub._id}`, ...prev])
    );

    return () => {
      s.off("assignment:created");
      s.off("submission:created");
      s.off("submission:updated");
    };
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-3">
        Welcome Admin, {user?.name}
      </h1>

      <div className="mb-6">
        <button
          className="px-4 py-2 bg-indigo-600 text-white rounded mr-3"
          onClick={() => nav("/admin/manage-users")}
        >
          Manage Users
        </button>

        <button
          className="px-4 py-2 bg-green-600 text-white rounded mr-3"
          onClick={() => nav("/admin/all-submissions")}
        >
          View All Submissions
        </button>

        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => nav("/admin/create-practical")}
        >
          Create Practical
        </button>
      </div>

      <div className="p-4 rounded bg-white/60 dark:bg-slate-800/60 border">
        <h2 className="font-semibold mb-2">Realtime Updates</h2>
        {events.length === 0 && (
          <p className="text-slate-500">No events yet...</p>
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
