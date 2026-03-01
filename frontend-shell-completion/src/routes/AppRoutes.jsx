import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import EmployerDashboard from "../pages/employer/EmployerDashboard";
import Jobs from "../pages/shared/Jobs";
import Profile from "../pages/shared/Profile";
import AuthLayout from "../layout/AuthLayout";
import DashboardLayout from "../layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import PostJob from "../pages/employer/PostJob";
import EmployerJobs from "../pages/employer/EmployerJobs";

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>

      {/* ---------------- AUTH ROUTES ---------------- */}
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={
            user ? <Navigate to="/dashboard" /> : <Login />
          }
        />
        <Route
          path="/register"
          element={
            user ? <Navigate to="/dashboard" /> : <Register />
          }
        />
      </Route>

      {/* ---------------- DASHBOARD LAYOUT ---------------- */}
      <Route element={<DashboardLayout />}>

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            user ? (
              user.role === "employer"
                ? <EmployerDashboard />
                : <CandidateDashboard />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* ---------------- CANDIDATE ROUTES ---------------- */}
        <Route
          path="/jobs"
          element={
            user?.role === "candidate"
              ? <Jobs />
              : <Navigate to="/dashboard" />
          }
        />

        <Route
          path="/profile"
          element={
            user?.role === "candidate"
              ? <Profile />
              : <Navigate to="/dashboard" />
          }
        />

        {/* ---------------- EMPLOYER ROUTES ---------------- */}
        <Route
          path="/employer/post-job"
          element={
            user?.role === "employer"
              ? <PostJob />
              : <Navigate to="/dashboard" />
          }
        />

        <Route
          path="/employer/jobs"
          element={
            user?.role === "employer"
              ? <EmployerJobs />
              : <Navigate to="/dashboard" />
          }
        />

      </Route>

      {/* ---------------- FALLBACK ---------------- */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}