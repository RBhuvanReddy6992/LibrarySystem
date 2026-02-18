import React from "react";
import { Outlet } from "react-router-dom";

const Users = () => {

  return (
    <div>
      <h1>Users Module</h1>
      <Outlet /> {/* Nested routes will render here */}
    </div>
  );
};

export default Users;
