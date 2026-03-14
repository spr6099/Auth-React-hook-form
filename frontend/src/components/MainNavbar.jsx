import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoutApi } from "../services/authServices";

const MainNavbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    await logoutApi();
    navigate("/login");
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
            <span>{user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default MainNavbar;
