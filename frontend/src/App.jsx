import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex">

      {/* FIXED SIDEBAR */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* MAIN CONTENT */}
      <div
        className={`flex-1 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        <Navbar />

        <div className="p-4 overflow-auto h-[calc(100vh-64px)]">
          <Outlet />  {/* <- This loads Dashboard or Insights */}
        </div>
      </div>
    </div>
  );
}
