// Combined updated Playlists & Coaching component with Tagged Calls integrated
import React, { useState } from "react";

export default function PlaylistsCoaching() {
  const [active, setActive] = useState("my");
  const [q, setQ] = useState("");

  const cards = [
    {
      title: "Excellent Closing Techniques",
      desc: "Examples of perfect call closings that led to conversions",
      tag: "Training",
      tagColor: "bg-[#E7F1FF] text-[#0B63E5]",
      calls: "12 calls",
      creator: "Sarah Johnson",
      date: "2025-11-13",
    },
    {
      title: "Objection Handling Masterclass",
      desc: "How top performers handle common objections",
      tag: "Training",
      tagColor: "bg-[#E7F1FF] text-[#0B63E5]",
      calls: "18 calls",
      creator: "Michael Brown",
      date: "2025-11-12",
    },
    {
      title: "Escalation Scenarios",
      desc: "Critical learning moments from escalated calls",
      tag: "Escalation",
      tagColor: "bg-[#FFEAD6] text-[#CE6A00]",
      calls: "8 calls",
      creator: "Emily Davis",
      date: "2025-11-11",
    },
    {
      title: "Empathy & Active Listening",
      desc: "Examples of exceptional customer empathy",
      tag: "Soft Skills",
      tagColor: "bg-[#F0E6FF] text-[#6B39C7]",
      calls: "15 calls",
      creator: "John Anderson",
      date: "2025-11-10",
    },
  ];

  const taggedCalls = [
    {
      id: "CALL-12891",
      tag: "Great Closing",
      tagBg: "bg-[#0B63E5]/10",
      tagColor: "text-[#0B63E5]",
      name: "Sarah Mitchell",
      desc: "Excellent example of handling customer frustration with empathy",
      reviewer: "John Anderson",
      duration: "12:34",
      addedBy: "Sarah Johnson",
    },
    {
      id: "CALL-12890",
      tag: "Escalation",
      tagBg: "bg-[#0B63E5]/8",
      tagColor: "text-[#0B63E5]",
      name: "Robert Chen",
      desc: "Excellent example of handling customer frustration with empathy",
      reviewer: "Emily Davis",
      duration: "18:42",
      addedBy: "Michael Brown",
    },
    {
      id: "CALL-12889",
      tag: "Training",
      tagBg: "bg-[#0B63E5]/10",
      tagColor: "text-[#0B63E5]",
      name: "Jennifer Lopez",
      desc: "Excellent example of handling customer frustration with empathy",
      reviewer: "Michael Brown",
      duration: "08:15",
      addedBy: "Emily Davis",
    },
    {
      id: "CALL-12888",
      tag: "Technical Issue",
      tagBg: "bg-[#6B39C7]/10",
      tagColor: "text-[#6B39C7]",
      name: "David Wilson",
      desc: "Excellent example of handling customer frustration with empathy",
      reviewer: "Sarah Johnson",
      duration: "15:20",
      addedBy: "Sarah Johnson",
    },
  ];

  const filtered = taggedCalls.filter(
    (c) =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.id.toLowerCase().includes(q.toLowerCase()) ||
      c.desc.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-6 space-y-8 w-full min-h-screen">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-semibold text-[#0f172a]">
            Playlists & Coaching
          </h1>
          <p className="text-sm text-[#6b7280] mt-2">
            Curate and share call examples for training
          </p>

          {/* Tabs — FIGMA QA STYLE */}
          <div className="flex gap-2 mt-4 mb-1 bg-[#ececf0] px-2 py-2 rounded-full w-fit">
            <button
              onClick={() => setActive("my")}
              className={`
      relative px-4 py-1.5 text-sm font-medium rounded-full transition
      ${
        active === "my"
          ? "bg-white text-[#1A1A1A] shadow-sm"
          : "text-gray-600 hover:text-[#1A1A1A]"
      }
    `}
            >
              My Playlists
            </button>

            <button
              onClick={() => setActive("tagged")}
              className={`
      relative px-4 py-1.5 text-sm font-medium rounded-full transition
      ${
        active === "tagged"
          ? "bg-white text-[#1A1A1A] shadow-sm"
          : "text-gray-600 hover:text-[#1A1A1A]"
      }
    `}
            >
              Tagged Calls
            </button>

            <button
              onClick={() => setActive("shared")}
              className={`
      relative px-4 py-1.5 text-sm font-medium rounded-full transition
      ${
        active === "shared"
          ? "bg-white text-[#1A1A1A] shadow-sm"
          : "text-gray-600 hover:text-[#1A1A1A]"
      }
    `}
            >
              Shared With Me
            </button>
          </div>
        </div>

        {/* Create Playlist */}
        <button className="flex items-center gap-2 bg-gradient-to-r from-[#1572ff] to-[#10b981] text-white px-4 py-2 rounded-lg shadow">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Create Playlist
        </button>
      </div>

      {/* Tagged Calls */}
      {active === "tagged" && (
        <div className="space-y-5">
          {/* Search Box */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
            <div className="flex items-center gap-3 bg-gray-100 rounded-md px-3 py-2 w-full">
              {/* Search Icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="#D1D5DB"
                  strokeWidth="1.6"
                />
                <path
                  d="M20 20L17 17"
                  stroke="#D1D5DB"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Input */}
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tagged calls..."
                className="w-full text-sm outline-none text-[#111827] bg-transparent"
              />
            </div>
          </div>

          {/* Tagged Calls List */}
          <div className="space-y-4">
            {filtered.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm flex items-start gap-4"
              >
                {/* Left Icon (Gradient Box) */}
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
                  </svg>
                </div>

                {/* CONTENT */}
                <div className="flex-1">
                  {/* Badges Row */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium text-blue-600 border-blue-200">
                      CALL-{c.id}
                    </span>

                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-gradient-to-r from-blue-600 to-teal-600 text-white`}
                    >
                      {c.tag}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="text-slate-900 mb-1 text-[15px] font-medium">
                    {c.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm mb-3">{c.desc}</p>

                  {/* Meta Information */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    {/* Reviewer */}
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      {c.reviewer}
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 6v6l4 2" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      {c.duration}
                    </div>

                    {/* Added By */}
                    <div className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                      </svg>
                      Added by {c.addedBy}
                    </div>
                  </div>
                </div>

                {/* Right Buttons */}
                <div className="flex gap-2 shrink-0">
                  {/* Play Button */}
                  <button className="flex items-center gap-2 border bg-white hover:bg-gray-50 h-8 rounded-md px-3 text-sm font-medium">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"></path>
                    </svg>
                    Play
                  </button>

                  {/* Add to Playlist */}
                  <button className="flex items-center gap-2 border bg-white hover:bg-gray-50 h-8 rounded-md px-3 text-sm font-medium">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14"></path>
                      <path d="M12 5v14"></path>
                    </svg>
                    Add to Playlist
                  </button>
                </div>
              </div>
            ))}

            {/* Empty State */}
            {filtered.length === 0 && (
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-sm text-gray-500">
                No tagged calls match your search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* My Playlists */}
      {active === "my" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-1">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0B63E5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
                  <path d="M10 9a1 1 0 0 1 1.5-.8l5 3a1 1 0 0 1 0 1.6l-5 3A1 1 0 0 1 10 15z" />
                </svg>

                <h2 className="text-[15px] font-medium text-[#1A1A1A]">
                  {item.title}
                </h2>
              </div>

              <p className="text-sm text-gray-600 mb-3">{item.desc}</p>

              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`px-2 py-1 rounded-md text-[11px] font-medium ${item.tagColor}`}
                >
                  {item.tag}
                </span>
                <span className="px-2 py-1 rounded-md text-[11px] bg-[#F2F2F2] text-gray-700">
                  {item.calls}
                </span>
              </div>

              <p className="text-[11px] text-gray-600 mb-1">
                Created by:{" "}
                <span className="font-medium text-[#333]">{item.creator}</span>
              </p>
              <p className="text-[11px] text-gray-500 mb-4">
                Last updated: {item.date}
              </p>

              <div className="border-t my-3" />

              <div className="flex items-center justify-between">
                {/* View Button */}
                <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg text-sm w-full bg-[#FAFAFA] hover:bg-gray-100">
                  <svg
                    width="15"
                    height="15"
                    fill="none"
                    stroke="#1A1A1A"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="11" height="11" rx="2" />
                    <path d="M7 5.5a1 1 0 0 1 1.5-.8l3.5 2a1 1 0 0 1 0 1.6l-3.5 2A1 1 0 0 1 7 10.5z" />
                  </svg>
                  View
                </button>

                {/* Share Button */}
                <button className="ml-3 flex items-center gap-2 px-4 py-2 border rounded-lg text-sm bg-[#FAFAFA] hover:bg-gray-100">
                  <svg
                    width="15"
                    height="15"
                    fill="none"
                    stroke="#1A1A1A"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11.5" cy="3.5" r="2" />
                    <circle cx="11.5" cy="11.5" r="2" />
                    <circle cx="3.5" cy="7.5" r="2" />
                    <path d="M5.3 8.4l4.4 2.2" />
                    <path d="M9.7 4.4L5.3 6.6" />
                  </svg>
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Shared Section */}
      {active === "shared" && (
        <div className="space-y-6">
          {/* Parent Card Wrapper (same as shadcn card) */}
          <div className="bg-white rounded-xl border shadow-sm flex flex-col gap-6">
            {/* Header */}
            <div className="px-6 pt-6 pb-2">
              <h4 className="text-[15px] font-medium text-[#111827]">
                Shared Training Material
              </h4>
            </div>

            {/* Card Content */}
            <div className="px-6 pb-6 space-y-4">
              {/* Card 1 */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-900">
                    Q4 Sales Training - Best Practices
                  </h3>
                  <span className="text-xs bg-white border border-blue-300 rounded-md px-2 py-0.5">
                    24 calls
                  </span>
                </div>

                <p className="text-slate-600 text-sm mb-3">
                  Shared by: Training Team
                </p>

                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-white text-sm hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M7 6v12l10-6L7 6z" fill="#111827" />
                  </svg>
                  View Playlist
                </button>
              </div>

              {/* Card 2 */}
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-900">
                    Difficult Customer Scenarios
                  </h3>
                  <span className="text-xs bg-white border border-purple-300 rounded-md px-2 py-0.5">
                    16 calls
                  </span>
                </div>

                <p className="text-slate-600 text-sm mb-3">
                  Shared by: Emily Davis
                </p>

                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-white text-sm hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M7 6v12l10-6L7 6z" fill="#111827" />
                  </svg>
                  View Playlist
                </button>
              </div>

              {/* Card 3 */}
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-900">
                    New Product Launch - Demo Scripts
                  </h3>
                  <span className="text-xs bg-white border border-teal-300 rounded-md px-2 py-0.5">
                    8 calls
                  </span>
                </div>

                <p className="text-slate-600 text-sm mb-3">
                  Shared by: Product Team
                </p>

                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-white text-sm hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M7 6v12l10-6L7 6z" fill="#111827" />
                  </svg>
                  View Playlist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Tags */}
      <div className="bg-white border rounded-xl">
        {/* Header */}
        <div className="px-6 pt-6">
          <h4 className="text-slate-900 text-base font-medium">
            Quick Tag Categories
          </h4>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 mt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* Great Closing */}
            <button className="inline-flex items-center h-9 px-4 py-2 gap-2 rounded-md border bg-white text-slate-900 hover:bg-slate-100 transition-all text-sm">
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
                className="w-4 h-4 text-yellow-600"
              >
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
              </svg>
              Great Closing
            </button>

            {/* Needs Improvement */}
            <button className="inline-flex items-center h-9 px-4 py-2 gap-2 rounded-md border bg-white text-slate-900 hover:bg-slate-100 transition-all text-sm">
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
                className="w-4 h-4 text-red-600"
              >
                <path d="M17 14V2"></path>
                <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"></path>
              </svg>
              Needs Improvement
            </button>

            {/* High Conversion */}
            <button className="inline-flex items-center h-9 px-4 py-2 gap-2 rounded-md border bg-white text-slate-900 hover:bg-slate-100 transition-all text-sm">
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
                className="w-4 h-4 text-teal-600"
              >
                <path d="M16 7h6v6"></path>
                <path d="m22 7-8.5 8.5-5-5L2 17"></path>
              </svg>
              High Conversion
            </button>

            {/* Excellent Communication */}
            <button className="inline-flex items-center h-9 px-4 py-2 gap-2 rounded-md border bg-white text-slate-900 hover:bg-slate-100 transition-all text-sm">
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
                className="w-4 h-4 text-blue-600"
              >
                <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
              </svg>
              Excellent Communication
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
