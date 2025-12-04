import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";

/* Student pages */
import StudentDashboard from "./pages/student/StudentDashboard";
import UploadPractical from "./pages/student/UploadPractical";
import SubmissionDetails from "./pages/student/SubmissionDetails";
import Assignments from "./pages/student/Assignments";

/* Teacher pages */
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import EvaluateSubmission from "./pages/teacher/EvaluateSubmission";
import CreateAssignment from "./pages/teacher/CreateAssignment";

/* Admin pages */
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ViewSubmissions from "./pages/admin/ViewSubmissions";
import SubmissionsView from "./pages/admin/SubmissionsView";
import CreatePractical from "./pages/admin/CreatePractical";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter
      // opt-in to v7 future flags to avoid console warnings in newer react-router versions
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            {/* Student routes */}
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/upload" element={<UploadPractical />} />
            <Route path="/student/submission/:id" element={<SubmissionDetails />} />
            <Route path="/student/assignments" element={<Assignments />} />

            {/* Teacher routes */}
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/teacher/evaluate" element={<EvaluateSubmission />} />
            <Route path="/teacher/create-assignment" element={<CreateAssignment />} />

            {/* Admin routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/manage-users" element={<ManageUsers />} />
            <Route path="/admin/submissions" element={<ViewSubmissions />} />
            <Route path="/admin/all-submissions" element={<SubmissionsView />} />
            <Route path="/admin/create-practical" element={<CreatePractical />} />
          </Route>

          {/* Fallback: any unknown route -> login (or customize) */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
