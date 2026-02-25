import React from "react";
import OwnerNav from "../../components/hotelOwner/OwnerNav";
import OwnerSidebar from "../../components/hotelOwner/OwnerSidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col h-screen">
      <OwnerNav />
      <div className="flex h-full">
        <OwnerSidebar />
        <div className="flex-1 p-4 p-10 md:px-10 h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
