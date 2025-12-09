import React, { useState } from "react";
import {
  Eye,
  ShieldCheck,
  AlertTriangle,
  Check,
  X,
  Download,
} from "lucide-react";

/* ---------- STATS ---------- */
const stats = [
  {
    label: "Avg QA Score",
    value: "87.5%",
    icon: (
      <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6 text-teal-600"
        >
          <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
          <path d="m9 11 3 3L22 4"></path>
        </svg>
      </div>
    ),
    iconBg: "", // REMOVE because icon already contains bg
    iconColor: "",
  },
  {
    label: "Calls Reviewed",
    value: "342",
    icon: <Eye className="w-4 h-4" />,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    label: "Violations",
    value: "23",
    icon: <AlertTriangle className="w-4 h-4" />,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    label: "Compliance Rate",
    value: "96.2%",
    icon: <ShieldCheck className="w-4 h-4" />,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
];

/* ---------- VIOLATIONS LIST ---------- */
const violations = [
  {
    id: "CALL-12890",
    severity: "High",
    status: "Under Review",
    title: "Failed to disclose call recording",
    agent: "Emily Davis",
    timestamp: "00:12",
  },
  {
    id: "CALL-12886",
    severity: "Critical",
    status: "Escalated",
    title: "PCI compliance - Card details mentioned",
    agent: "James Miller",
    timestamp: "04:32",
  },
  {
    id: "CALL-12884",
    severity: "Medium",
    status: "Resolved",
    title: "Incomplete customer verification",
    agent: "Michael Brown",
    timestamp: "01:15",
  },
];

/* ---------- SCORECARD ---------- */
const scorecard = {
  id: "CALL-12891",
  agent: "John Anderson",
  reviewed: "2025-11-14",
  totalScore: 92,
  sections: [
    {
      title: "Greeting & Opening",
      score: 100,
      max: 100,
      progress: 100,
      items: [
        { text: "Professional greeting used", ok: true },
        { text: "Agent identified themselves", ok: true },
        { text: "Offered assistance", ok: true },
      ],
    },
    {
      title: "Verification & Security",
      score: 90,
      max: 100,
      progress: 90,
      items: [
        { text: "Customer identity verified", ok: true },
        { text: "Data privacy mentioned", ok: true },
        { text: "Account access confirmed", ok: false },
      ],
    },
    {
      title: "Problem Resolution",
      score: 95,
      max: 100,
      progress: 95,
      items: [
        { text: "Active listening demonstrated", ok: true },
        { text: "Solution offered", ok: true },
        { text: "Customer agreement obtained", ok: true },
        { text: "Follow-up arranged", ok: false },
      ],
    },
    {
      title: "Soft Skills",
      score: 85,
      max: 100,
      progress: 85,
      items: [
        { text: "Empathy shown", ok: true },
        { text: "Professional tone maintained", ok: true },
        { text: "Clear communication", ok: true },
        { text: "Patience demonstrated", ok: false },
      ],
    },
  ],
};

/* ---------------------------------------------------------------------- */

export default function QACompliance() {
  const [activeTab, setActiveTab] = useState("scorecard");

  return (
    <div className="w-full min-h-screen text-[#111827] px-8 py-8">
      {/* HEADER */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold mb-1">QA & Compliance</h1>
          <p className="text-sm text-slate-500 mt-2">
            Quality assurance and compliance monitoring
          </p>
        </div>

        <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200 shadow-sm text-sm">
          <Download className="w-4 h-4 text-slate-700" />
          Export Report
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <div className="text-xs text-slate-500">{s.label}</div>
              <div className="mt-2 text-lg font-semibold">{s.value}</div>
            </div>
            <div
              className={`w-10 h-10 rounded-md flex items-center justify-center ${s.iconBg}`}
            >
              <div className={s.iconColor}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TABS — FIGMA STYLE MATCHED */}
      <div className="flex gap-2 mb-6 bg-[#ececf0] px-2 py-2 rounded-full w-fit">
        {["scorecard", "violations", "ai"].map((tab) => (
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
            {tab === "scorecard" && "QA Scorecard"}
            {tab === "violations" && "Compliance Violations"}
            {tab === "ai" && "AI Assistance"}
          </button>
        ))}
      </div>

      {/* --------------------------------------------- */}
      {/*               SCORECARD TAB                  */}
      {/* --------------------------------------------- */}
      {activeTab === "scorecard" && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-sm font-medium text-slate-700">
                Quality Scorecard - {scorecard.id}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Agent: {scorecard.agent} • Reviewed: {scorecard.reviewed}
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500">Total Score</div>
              <div className="mt-1 inline-flex items-center justify-center px-3 py-1 rounded-md bg-gradient-to-r from-[#00B0FF] to-[#0066FF] text-white text-sm font-semibold">
                {scorecard.totalScore}%
              </div>
            </div>
          </div>

          {/* SECTIONS */}
          <div className="space-y-10">
            {scorecard.sections.map((section, index) => (
              <div key={index}>
                <div className="flex justify-between mb-3">
                  <span className="text-sm font-medium text-slate-700">
                    {section.title}
                  </span>
                  <span className="text-xs text-slate-500">
                    {section.score} / {section.max}
                  </span>
                </div>

                <div className="w-full h-3 bg-slate-200 rounded-md mb-4 overflow-hidden">
                  <div
                    className="h-full bg-[#0b0b14]"
                    style={{ width: `${section.progress}%` }}
                  />
                </div>

                <div className="space-y-2">
                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-[#F8FAFC] px-4 py-3 rounded-md"
                    >
                      <span className="text-sm text-slate-700">
                        {item.text}
                      </span>
                      {item.ok ? (
                        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-emerald-50 border border-emerald-100">
                          <Check className="w-4 h-4 text-emerald-600" />
                        </span>
                      ) : (
                        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-red-50 border border-red-100">
                          <X className="w-4 h-4 text-red-600" />
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-100" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --------------------------------------------- */}
      {/*          COMPLIANCE VIOLATIONS TAB            */}
      {/* --------------------------------------------- */}
      {activeTab === "violations" && (
        <div className="space-y-4">
          {violations.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm flex items-center justify-between"
            >
              {/* Left side */}
              <div className="w-[80%]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[12px] px-2 py-1 rounded-md border border-[#E6EEFF] text-[#2563EB] bg-white">
                    {v.id}
                  </span>

                  {/* Severity */}
                  <span
                    className={`text-[12px] px-2 py-1 rounded-md font-medium ${
                      v.severity === "Critical"
                        ? "bg-[#FFEDEE] text-[#C53030] border border-[#FADAD6]"
                        : v.severity === "High"
                        ? "bg-[#FFF4E6] text-[#C97706] border border-[#F6E6D6]"
                        : "bg-[#FFFBEB] text-[#B45309] border border-[#FEF3C7]"
                    }`}
                  >
                    {v.severity}
                  </span>

                  {/* Status */}
                  <span
                    className={`text-[12px] px-2 py-1 rounded-md font-medium ${
                      v.status === "Escalated"
                        ? "bg-[#FFECEB] text-[#C53030] border border-[#FADAD6]"
                        : v.status === "Under Review"
                        ? "bg-[#EEF2FF] text-[#3730A3] border border-[#E6EEFF]"
                        : "bg-[#ECFDF5] text-[#059669] border border-[#D1FAE5]"
                    }`}
                  >
                    {v.status}
                  </span>
                </div>

                <div className="text-sm font-medium text-[#0f172a] mb-1">
                  {v.title}
                </div>
                <div className="text-xs text-slate-500">
                  Agent: {v.agent} • Timestamp: {v.timestamp}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  className="
    inline-flex items-center justify-center whitespace-nowrap
    text-sm font-medium transition-all
    disabled:pointer-events-none disabled:opacity-50
    [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4
    shrink-0 [&_svg]:shrink-0
    outline-none focus-visible:border-ring focus-visible:ring-ring/50
    focus-visible:ring-[3px]
    border bg-background text-foreground
    hover:bg-accent hover:text-accent-foreground
    h-8 rounded-md px-3 gap-2
  "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-eye w-4 h-4"
                  >
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  Review
                </button>

                <button
                  className="
    inline-flex items-center justify-center
    whitespace-nowrap text-sm font-medium
    transition-all
    disabled:pointer-events-none disabled:opacity-50
    border bg-background text-foreground
    hover:bg-accent hover:text-accent-foreground
    h-8 rounded-md px-3 gap-2
    outline-none focus-visible:border-ring focus-visible:ring-ring/50
    focus-visible:ring-[3px]
  "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-flag w-4 h-4"
                  >
                    <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"></path>
                  </svg>
                  Flag
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --------------------------------------------- */}
      {/*                AI ASSISTANCE TAB              */}
      {/* --------------------------------------------- */}
      {activeTab === "ai" && (
        <div className="space-y-8">
          {/* ---------- AI Suggestions Section ---------- */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-sm font-medium text-slate-700 mb-6">
              AI-Powered QA Suggestions
            </h2>

            {/* Suggestion Item */}
            {[
              {
                id: "CALL-12891",
                text: "Consider adding more empathy statements during problem resolution",
                confidence: "87% confidence",
              },
              {
                id: "CALL-12889",
                text: "Follow-up was not scheduled – recommend adding to script",
                confidence: "92% confidence",
              },
              {
                id: "CALL-12887",
                text: "Closing could be stronger – review best practices",
                confidence: "78% confidence",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-lg border border-[#E3EEFF] bg-[#F4F8FF] mb-4 flex items-center justify-between"
              >
                <div>
                  <span className="text-[12px] px-2 py-1 rounded-md border border-[#D6E8FF] text-[#2563EB] bg-white">
                    {item.id}
                  </span>
                  <p className="text-sm text-slate-700 mt-2">{item.text}</p>
                </div>

                <span className="text-[12px] px-3 py-1 rounded-md border border-[#D6E8FF] text-[#2563EB] bg-white">
                  {item.confidence}
                </span>
              </div>
            ))}
          </div>

          {/* ---------- Auto-QA Performance Section ---------- */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-sm font-medium text-slate-700 mb-6">
              Auto-QA Performance
            </h2>

            <div className="grid grid-cols-3 gap-6">
              {/* Calls Auto Scored */}
              <div className="bg-[#F8FAFC] border border-slate-100 rounded-lg py-6 flex flex-col items-center">
                <div className="text-xl font-semibold text-[#0f172a]">892</div>
                <div className="text-xs text-slate-500 mt-1">
                  Calls Auto-Scored
                </div>
              </div>

              {/* Accuracy Rate */}
              <div className="bg-[#F8FAFC] border border-slate-100 rounded-lg py-6 flex flex-col items-center">
                <div className="text-xl font-semibold text-[#0f172a]">
                  94.5%
                </div>
                <div className="text-xs text-slate-500 mt-1">Accuracy Rate</div>
              </div>

              {/* Issues Flagged */}
              <div className="bg-[#F8FAFC] border border-slate-100 rounded-lg py-6 flex flex-col items-center">
                <div className="text-xl font-semibold text-[#0f172a]">23</div>
                <div className="text-xs text-slate-500 mt-1">
                  Issues Flagged
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
