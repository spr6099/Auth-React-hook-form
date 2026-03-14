import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MainNavbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Still navigate to login even if logout API fails
      navigate("/login");
    }
  };

  return (
    <nav className="px-6 py-4 flex justify-between items-center bg-gray-400">
      <h1>MyApp</h1>

      <div className="flex gap-3">
        {!user ? (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="font-medium">{user.name}</span>
                <span className="text-gray-600 ml-2">({user.email})</span>
                <span className={`px-2 py-1 rounded text-xs ml-2 ${
                  user.role === 'admin' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {user.role}
                </span>
              </div>
              {user.role === 'admin' && (
                <Link 
                  to="/admin/dashboard" 
                  className="text-blue-600 hover:text-blue-800"
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default MainNavbar;
