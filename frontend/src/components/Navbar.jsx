import React, { useState, useRef, useEffect } from "react";
import { Bell, Search, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  // Toggle dropdown
  const toggleMenu = () => setOpen(!open);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("auth");
    sessionStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <div className="w-full bg-white h-16 border-b flex items-center px-6 justify-between">
      {/* Search Bar */}
      <div className="flex items-center w-[380px] bg-gray-100 px-4 py-2 rounded-xl">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search calls, agents, topics..."
          className="ml-2 bg-transparent w-full focus:outline-none text-sm"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer">
          <Bell size={20} className="text-gray-500" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={menuRef}>
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={toggleMenu}
          >
            <div className="w-10 h-10 rounded-full text-white flex items-center justify-center font-semibold bg-gradient-to-r from-blue-500 to-teal-500 shadow-md">
              JD
            </div>
            <div className="leading-tight hidden md:block">
              <p className="font-medium text-sm">John Doe</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>

          {/* Dropdown Box */}
          {open && (
            <div className="absolute right-0 mt-3 w-40 bg-white shadow-lg rounded-xl border py-2 z-50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 w-full text-left"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
