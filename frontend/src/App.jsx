import React, { useState } from "react";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layout/mainLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminDashboard from "./pages/admin/Dashboard.jsx";
import UserDashboard from "./pages/user/Dashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import AdminLayout from "./pages/admin/layout/AdminLayout.jsx";
import ManageUsers from "./pages/admin/ManageUsers.jsx";
import MainNavbar from "./components/MainNavbar.jsx";

const App = () => {
  return (
    <>
      <Routes>
        {/* Auth Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>

        {/* User Routes */}
        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <MainNavbar />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<UserDashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
