import React, { useState } from "react";
import { ChevronDown, Key, User } from "lucide-react";
import { Users, Shield } from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="w-full min-h-screen p-6 text-[#1A1A1A]">
      {/* PAGE TITLE */}
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="text-sm text-gray-500 mt-2 mb-6">
        Manage your account and system preferences
      </p>

      {/* FIGMA TABS — ONLY DESIGN UPDATED */}
      <div className="flex gap-2 mb-8 bg-[#ececf0] px-2 py-2 rounded-full w-fit">
        {[
          "Profile",
          "Notifications",
          "Team & Users",
          "API & Integrations",
          "Data & Privacy",
        ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
        relative px-4 py-1.5 text-sm font-medium rounded-full transition
        ${
          activeTab === tab
            ? "bg-white text-[#1A1A1A] shadow-sm"
            : "text-gray-600 hover:text-[#1A1A1A]"
        }
      `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CONTENT WRAPPER */}
      <div className="space-y-6">
        {/* =================== NOTIFICATIONS CONTENT =================== */}
        {activeTab === "Notifications" && (
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm">
            {/* Header */}
            <div className="px-6 py-4 flex items-center gap-2 font-semibold text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-gray-700"
                aria-hidden="true"
              >
                <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
              </svg>
              Notification Preferences
            </div>

            {/* Notification Boxes */}
            <div className="px-6 py-6 space-y-4">
              {[
                {
                  title: "Email Notifications",
                  desc: "Receive email updates for important events",
                  enabled: true,
                },
                {
                  title: "Compliance Alerts",
                  desc: "Get notified of compliance violations",
                  enabled: true,
                },
                {
                  title: "QA Score Alerts",
                  desc: "Notify when QA scores fall below threshold",
                  enabled: true,
                },
                {
                  title: "Weekly Reports",
                  desc: "Receive weekly performance summaries",
                  enabled: true,
                },
                {
                  title: "New Call Alerts",
                  desc: "Get notified when new calls are analyzed",
                  enabled: false,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#FAFCFE] border border-[#EEF1F4] rounded-lg px-6 py-5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-[15px] text-[#1A1A1A]">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                  </div>

                  {/* Toggle Switch */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked={item.enabled}
                    />
                    <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-[#0F172A] transition"></div>
                    <div className="absolute w-5 h-5 bg-white rounded-full left-1 top-0.5 transition peer-checked:translate-x-5 shadow"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================== PROFILE CONTENT =================== */}
        {activeTab === "Profile" && (
          <>
            {/* ------------ PROFILE INFORMATION CARD ------------ */}
            <div className="bg-white text-card-foreground rounded-xl border">
              {/* Header */}
              <div className="px-6 pt-6 pb-4 ">
                <h4 className="flex items-center gap-2 font-semibold text-[#1A1A1A]">
                  <User size={18} />
                  Profile Information
                </h4>
              </div>

              {/* FIELDS */}
              <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    First Name
                  </label>
                  <div className="bg-[#FAFCFE] px-6 py-4 rounded-lg border border-[#EEF1F4]">
                    <p className="text-sm text-gray-500">John</p>
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Last Name
                  </label>
                  <div className="bg-[#FAFCFE] px-6 py-4 rounded-lg border border-[#EEF1F4]">
                    <p className="text-sm text-gray-500">Doe</p>
                  </div>
                </div>

                {/* Email */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Email Address
                  </label>
                  <div className="bg-[#FAFCFE] px-6 py-4 rounded-lg border border-[#EEF1F4]">
                    <p className="text-sm text-gray-500">
                      john.doe@company.com
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Role
                  </label>
                  <select className="w-full px-4 py-3 text-sm text-gray-500 rounded-lg border border-[#EEF1F4] bg-[#FAFCFE] outline-none">
                    <option>Administrator</option>
                    <option>Supervisor</option>
                    <option>Agent</option>
                    <option>Analyst</option>
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="px-6 pb-6 flex justify-end gap-2">
                <button className="border border-gray-300 px-4 py-2 text-sm rounded-md hover:bg-gray-50">
                  Cancel
                </button>
                <button className="px-4 py-2 text-sm rounded-md text-white bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                  Save Changes
                </button>
              </div>
            </div>

            {/* ------------ CHANGE PASSWORD CARD ------------ */}
            <div className="bg-white text-card-foreground rounded-xl border mt-6">
              {/* Header */}
              <div className="px-6 pt-6 pb-4  flex items-center gap-2 font-semibold text-[#1A1A1A]">
                <Key size={18} />
                Change Password
              </div>

              {/* Fields */}
              <div className="px-6 py-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder=""
                    className="w-full px-6 py-4 text-xs text-gray-500 rounded-lg border border-[#EEF1F4] bg-[#FAFCFE] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder=""
                    className="w-full px-6 py-4 text-xs text-gray-500 rounded-lg border border-[#EEF1F4] bg-[#FAFCFE] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    placeholder=""
                    className="w-full px-6 py-4 text-xs text-gray-500 rounded-lg border border-[#EEF1F4] bg-[#FAFCFE] outline-none"
                  />
                </div>
              </div>

              {/* Update button */}
              <div className="px-6 pb-6 flex justify-end">
                <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-sm">
                  Update Password
                </button>
              </div>
            </div>
          </>
        )}

        {/* =================== TEAM & USERS CONTENT =================== */}
        {activeTab === "Team & Users" && (
          <div className="space-y-10">
            {/* =================== TEAM MEMBERS CARD =================== */}
            <div className="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm">
              {/* Header */}
              <div className="px-6 py-4  border-[#E6EAF0] flex justify-between items-center">
                <div className="flex items-center gap-2 font-semibold text-[#1A1A1A] text-[15px]">
                  <Users size={18} className="text-gray-600" />
                  Team Members
                </div>

                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm rounded-lg shadow-sm hover:opacity-90">
                  Invite User
                </button>
              </div>

              {/* Member Fields */}
              <div className="px-6 py-6 space-y-4">
                {[
                  {
                    name: "John Anderson",
                    email: "john.a@company.com",
                    role: "Administrator",
                  },
                  {
                    name: "Emily Davis",
                    email: "emily.d@company.com",
                    role: "Supervisor",
                  },
                  {
                    name: "Michael Brown",
                    email: "michael.b@company.com",
                    role: "Agent",
                  },
                  {
                    name: "Sarah Johnson",
                    email: "sarah.j@company.com",
                    role: "Analyst",
                  },
                ].map((member, i) => (
                  <div
                    key={i}
                    className="bg-[#FAFCFE] rounded-lg border border-[#EEF1F4] px-6 py-5 flex items-center justify-between"
                  >
                    {/* Left */}
                    <div className="leading-tight">
                      <p className="font-medium text-[15px] text-[#1A1A1A]">
                        {member.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {member.email}
                      </p>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">
                        {member.role}
                      </span>

                      <button className="px-3 py-1.5 text-xs border border-[#C9CDD2] rounded-md bg-white hover:bg-gray-50">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* =================== ROLES & PERMISSIONS CARD =================== */}
            <div className="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm">
              {/* Header */}
              <div className="px-6 py-4 border-[#E6EAF0] font-semibold text-[#1A1A1A] text-[15px] flex items-center gap-2">
                <Shield size={18} className="text-gray-600" />
                Roles & Permissions
              </div>

              {/* Boxes */}
              <div className="px-6 py-6 space-y-4">
                {[
                  {
                    role: "Administrator",
                    desc: "Full access to all features and settings",
                  },
                  {
                    role: "Supervisor",
                    desc: "Can manage team, review calls, and generate reports",
                  },
                  {
                    role: "Agent",
                    desc: "Can view own calls and performance metrics",
                  },
                  {
                    role: "Analyst",
                    desc: "Can view all calls and generate analytics",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-[#FAFCFE] rounded-lg border border-[#EEF1F4] px-6 py-5"
                  >
                    <p className="font-medium text-[15px] text-[#1A1A1A]">
                      {item.role}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================== API & INTEGRATIONS CONTENT =================== */}
        {activeTab === "API & Integrations" && (
          <div className="space-y-10">
            {/* =================== API Key CARD =================== */}
            <div className="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm">
              {/* Header */}
              <div className="px-6 py-4 border-[#E6EAF0] flex items-center gap-2 font-semibold text-[#1A1A1A] text-[15px]">
                {/* Zap Icon (Lucide) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-600"
                >
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                </svg>
                API & Integrations
              </div>

              {/* API Key Input */}
              <div className="px-6 py-5 space-y-3 bg-[#FAFCFE]">
                <label
                  htmlFor="apiKey"
                  className="text-sm font-medium text-[#1A1A1A]"
                >
                  API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    id="apiKey"
                    value="sk_live_••••••••••••••••"
                    readOnly
                    className="flex-1 h-9 px-3 rounded-md border border-gray-300 bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-1 bg-white text-black border border-gray-300 rounded-md text-sm hover:bg-gray-100">
                    Regenerate
                  </button>
                </div>
              </div>

              {/* Connected Services */}
              <div className="px-6 py-5 space-y-3 bg-slate-50">
                <h3 className="text-sm font-semibold text-[#1A1A1A]">
                  Connected Services
                </h3>

                {[
                  {
                    name: "Salesforce CRM",
                    desc: "Sync call data with Salesforce",
                    enabled: true,
                  },
                  {
                    name: "Zendesk",
                    desc: "Import support tickets",
                    enabled: false,
                  },
                  {
                    name: "Slack Notifications",
                    desc: "Send alerts to Slack channels",
                    enabled: true,
                  },
                ].map((service, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 
        bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {service.name}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        {service.desc}
                      </p>
                    </div>

                    {/* Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="peer sr-only"
                        defaultChecked={service.enabled}
                      />

                      {/* CONDITIONAL TOGGLE BACKGROUND */}
                      <div
                        className={`h-5 w-10 rounded-full transition-all
            ${
              service.enabled
                ? "bg-slate-600 peer-checked:bg-[#0F172A]"
                : "bg-slate-300 peer-checked:bg-[#0F172A]"
            }
          `}
                      ></div>

                      <span
                        className="absolute left-1 top-1/2 -translate-y-1/2
            h-4 w-4 bg-white rounded-full shadow
            transition-all peer-checked:translate-x-5"
                      ></span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================== DATA & PRIVACY CONTENT =================== */}
        {activeTab === "Data & Privacy" && (
          <div className="space-y-6">
            {/* ---------------- DATA RETENTION ---------------- */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              {/* Header */}
              <div className="flex items-center gap-2 px-6 py-5 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-700"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                  <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
                  <path d="M3 12A9 3 0 0 0 21 12"></path>
                </svg>
                <h3 className="text-slate-900 font-semibold text-md">
                  Data Retention
                </h3>
              </div>

              {/* Body */}
              <div className="px-6 py-6 space-y-5">
                {/* Row 1 — Select */}
                <div className="space-y-1">
                  <label className="text-sm text-slate-600 font-medium">
                    Call Data Retention Period
                  </label>

                  <div className="relative">
                    <select
                      className="
                h-10 w-full 
                px-3 pr-9 
                bg-slate-50 
                border border-slate-200 
                rounded-lg 
                text-sm text-slate-700
                appearance-none
              "
                      defaultValue="90 Days"
                    >
                      <option value="30 Days">30 Days</option>
                      <option value="90 Days">90 Days</option>
                      <option value="180 Days">180 Days</option>
                      <option value="1 Year">1 Year</option>
                      <option value="Indefinite">Indefinite</option>
                    </select>

                    {/* Arrow */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </div>
                </div>

                {/* Row 2 — Select */}
                <div className="space-y-1">
                  <label className="text-sm text-slate-600 font-medium">
                    Archive Retention Period
                  </label>

                  <div className="relative">
                    <select
                      className="
                h-10 w-full 
                px-3 pr-9 
                bg-slate-50 
                border border-slate-200 
                rounded-lg 
                text-sm text-slate-700
                appearance-none
              "
                      defaultValue="1 Year"
                    >
                      <option value="1 Year">1 Year</option>
                      <option value="2 Years">2 Years</option>
                      <option value="Indefinite">Indefinite</option>
                    </select>

                    {/* Arrow */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* ---------------- PRIVACY & COMPLIANCE ---------------- */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              {/* Header */}
              <div className="flex items-center gap-2 px-6 py-5 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-700"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                </svg>
                <h3 className="text-slate-900 font-semibold text-md">
                  Privacy & Compliance
                </h3>
              </div>

              {/* Body */}
              <div className="px-6 py-6 space-y-4">
                {[
                  {
                    title: "PCI DSS Compliance Mode",
                    desc: "Redact payment card information",
                  },
                  {
                    title: "GDPR Compliance",
                    desc: "Enable data anonymization features",
                  },
                  {
                    title: "Call Recording Disclosure",
                    desc: "Auto-detect recording disclosures",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600">{item.desc}</p>
                    </div>

                    {/* Custom Toggle */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="peer sr-only" />

                      {/* DARK Toggle Track */}
                      <div
                        className="
      h-5 w-10 rounded-full 
      bg-slate-600
      transition-all
      peer-checked:bg-[#0F172A]
    "
                      ></div>

                      {/* Knob */}
                      <span
                        className="
      absolute left-1 top-1/2 -translate-y-1/2
      h-4 w-4 bg-white rounded-full 
      transition-all
      peer-checked:translate-x-5
    "
                      ></span>
                    </label>
                  </div>
                ))}

                {/* -------- DANGER ZONE -------- */}
                <div className="p-5 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="text-red-900 text-sm font-semibold mb-1">
                    Danger Zone
                  </h3>
                  <p className="text-red-700 text-xs mb-3">
                    Permanently delete all call data and analytics
                  </p>
                  <button className="px-4 py-2 bg-red-100 text-red-600 rounded-md text-sm font-medium">
                    Delete All Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
