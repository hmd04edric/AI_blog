import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header";
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <div>
      <Toaster position="top-right" />
      <Header />
      <Outlet />
    </div>
  );
};

export default Layout;
