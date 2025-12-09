import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Phone,
  Lightbulb,
  ShieldCheck,
  PlaySquare,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
} from "lucide-react";

export default function Sidebar({ collapsed, setCollapsed }) {
  const { pathname } = useLocation();

  const menu = [
    {
      label: "Dashboard",
      icon: <LayoutDashboard size={18} />,
      path: "/dashboard",
    },
    {
      label: "Insights",
      icon: <Lightbulb size={18} />,
      path: "/dashboard/insights",
    },
    { label: "Calls", icon: <Phone size={18} />, path: "/dashboard/calls" },
    {
      label: "QA & Compliance",
      icon: <ShieldCheck size={18} />,
      path: "/dashboard/qa",
    },
    {
      label: "Playlists / Coaching",
      icon: <PlaySquare size={18} />,
      path: "/dashboard/playlists",
    },
    {
      label: "Reports",
      icon: <FileText size={18} />,
      path: "/dashboard/reports",
    },
    {
      label: "Settings",
      icon: <Settings size={18} />,
      path: "/dashboard/settings",
    },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-white border-r flex flex-col p-4 transition-all duration-300 
      ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-12 h-12 flex items-center justify-center rounded-2xl 
               bg-gradient-to-r from-blue-500 to-teal-500 shadow-md"
          >
            <Shield className="text-white" size={30} />
          </div>

          {!collapsed && (
            <div className="leading-tight">
              <h1 className="font-semibold text-lg">Call Master</h1>
              <p className="text-xs text-gray-500 mt-px">Analytics</p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-gray-100 text-gray-600"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* MENU */}
      <ul className="space-y-2 overflow-auto">
        {menu.map((item, index) => {
          const active = pathname === item.path;

          return (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer block
            ${
              active
                ? "bg-blue-100 text-blue-600 font-medium"
                : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
            }
          `}
              >
                {item.icon}
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>

      {!collapsed && (
        <div className="mt-auto text-xs text-gray-400 px-3">
          Manage cookies or opt out
        </div>
      )}
    </div>
  );
}
