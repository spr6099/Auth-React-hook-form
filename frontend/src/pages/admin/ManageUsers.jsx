import React from "react";
import { useEffect } from "react";
import { getUsersApi } from "../../services/adminServices";

const ManageUsers = () => {
  useEffect(() => {
    const res = getUsersApi();
    console.log(res);
  }, []);
  return <div>ManageUsers</div>;
};

export default ManageUsers;
