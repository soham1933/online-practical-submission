import React, { useEffect, useState } from "react";
import { fetchUsers } from "../../api/adminAPI";

export default function ManageUsers(){
  const [users, setUsers] = useState([]);
  useEffect(()=> {
    (async ()=> {
      const res = await fetch("http://localhost:5000/api/admin/users", { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }).then(r=>r.json()).catch(()=>({users:[]}));
      setUsers(res.users || []);
    })();
  }, []);
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-3">Manage Users</h2>
      <div className="space-y-3">
        {users.length === 0 && <div className="text-slate-500">No users found</div>}
        {users.map(u => (
          <div key={u._id} className="p-3 bg-white/60 dark:bg-slate-800/60 rounded border">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{u.name || u.email}</div>
                <div className="text-sm text-slate-500 dark:text-slate-300">Role: {u.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}