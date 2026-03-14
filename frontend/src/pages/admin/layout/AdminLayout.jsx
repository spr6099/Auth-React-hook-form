import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import MainNavbar from "../../../components/MainNavbar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen overflow-hidden">
      <AdminSidebar />
      <div className=" flex flex-col flex-1">
        <MainNavbar />
        <div className="p-2  flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
