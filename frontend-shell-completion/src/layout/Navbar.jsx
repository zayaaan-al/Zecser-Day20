import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600">
          JobPortal
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-gray-600 font-medium">

          <Link
            to="/dashboard"
            className="hover:text-blue-600 transition"
          >
            Dashboard
          </Link>

          {/* Candidate Navigation */}
          {user?.role === "candidate" && (
            <>
              <Link
                to="/jobs"
                className="hover:text-blue-600 transition"
              >
                Jobs
              </Link>

              <Link
                to="/profile"
                className="hover:text-blue-600 transition"
              >
                Profile
              </Link>
            </>
          )}

          {/* Employer Navigation */}
          {user?.role === "employer" && (
            <>
              <Link
                to="/employer/post-job"
                className="hover:text-blue-600 transition"
              >
                Job Post
              </Link>

              <Link
                to="/employer/jobs"
                className="hover:text-blue-600 transition"
              >
                Job List
              </Link>
            </>
          )}

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-gray-600 font-medium border-t pt-4">

          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>

          {user?.role === "candidate" && (
            <>
              <Link
                to="/jobs"
                onClick={() => setIsOpen(false)}
              >
                Jobs
              </Link>

              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
              >
                Profile
              </Link>
            </>
          )}

          {user?.role === "employer" && (
            <>
              <Link
                to="/employer/post-job"
                onClick={() => setIsOpen(false)}
              >
                Job Post
              </Link>

              <Link
                to="/employer/jobs"
                onClick={() => setIsOpen(false)}
              >
                Job List
              </Link>
            </>
          )}

          <button
            onClick={() => {
              handleLogout();
              setIsOpen(false);
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-xl"
          >
            Logout
          </button>

        </div>
      )}
    </nav>
  );
}