import React from "react";
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  const linkClass =
    "block px-4 py-2 rounded-md hover:bg-gray-700 transition";

  const activeClass = "bg-gray-700";

  return (
    <div className="w-64 bg-gray-900 text-white  p-4">

      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="flex flex-col gap-2">

        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          Settings
        </NavLink>

      </nav>

    </div>
  );
};

export default AdminSidebar;