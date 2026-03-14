import React from "react";
import { Outlet } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";

const MainLayout = () => {
  return (
    <>
      <MainNavbar />
      <div>
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
