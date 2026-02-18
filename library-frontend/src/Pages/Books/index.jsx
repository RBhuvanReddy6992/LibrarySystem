import React from "react";
import { Outlet } from "react-router-dom";

const Books = () => {
  return (
    <div>
      <h1>Books Module</h1>
      <Outlet /> {/* Nested routes will render here */}
    </div>
  );
};

export default Books;