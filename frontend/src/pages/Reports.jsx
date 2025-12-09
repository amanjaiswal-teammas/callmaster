import React from "react";
import {
  Calendar,
  Sliders,
  Download,
  BarChart2,
  User2,
  TrendingUp,
  Target,
  BarChart3,
  Users,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Reports() {
  /* ----- Chart Data ----- */
  const categoryData = [
    { name: "Sales", value: 460 },
    { name: "Support", value: 520 },
    { name: "BPO", value: 230 },
  ];

  const monthlyData = [
    { week: "Week 1", calls: 270, conversions: 95 },
    { week: "Week 2", calls: 300, conversions: 110 },
    { week: "Week 3", calls: 290, conversions: 105 },
    { week: "Week 4", calls: 360, conversions: 130 },
  ];

  return (
    <div className="w-full p-6 text-[#1F2937]">
      {/* ---------------- TITLE ---------------- */}
      <h1 className="text-[22px] font-semibold">Reports</h1>
      <p className="text-[13px] text-gray-500 mt-2">
        Generate and export detailed analytics reports
      </p>

      {/* ---------------- FILTER BAR ---------------- */}
      <FilterBar />

      {/* ---------------- TOP CARDS ---------------- */}
      <TopCards />

      {/* ---------------- SLA PERFORMANCE ---------------- */}
      <SLAPerformanceSection />

      {/* ---------------- AGENT SCORECARD ---------------- */}
      <AgentScorecardSection />

      {/* ---------------- CHART ROW (2 cards) ---------------- */}
      <div className="grid grid-cols-2 gap-6 mt-8">
        {/* ---- CALL CATEGORY ---- */}
        <ChartCard title="Call Category Distribution">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="url(#blueGrad)"
                radius={[6, 6, 0, 0]}
              />
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F8EF7" />
                  <stop offset="100%" stopColor="#22C5A8" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ---- MONTHLY TRENDS ---- */}
        <ChartCard title="Monthly Trends">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart
              data={monthlyData}
              margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

              <XAxis dataKey="week" tick={{ fill: "#6b7280", fontSize: 12 }} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />

              {/* Tooltip */}
              <Tooltip />

              {/* Legend at bottom */}
              <Legend verticalAlign="bottom" height={24} />

              {/* Calls - Blue */}
              <Line
                type="monotone"
                dataKey="calls"
                name="Calls"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ r: 4 }}
              />

              {/* Conversions - Green */}
              <Line
                type="monotone"
                dataKey="conversions"
                name="Conversions"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ---------------- SCHEDULED REPORTS ---------------- */}
      <ScheduledReports />
    </div>
  );
}

/* ------------------------------------------------------- */
/* ---------------------- COMPONENTS ---------------------- */
/* ------------------------------------------------------- */

function FilterBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mt-6 mb-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Date Range */}
          <div
            className="
              flex items-center gap-2
              border rounded-md px-3 py-2
              bg-white shadow-sm
              text-sm cursor-pointer
              hover:bg-gray-50 transition
            "
            onClick={() => console.log("open date range picker")}
          >
            <Calendar size={16} className="text-gray-700 font-semibold" />
            <span className="font-semibold text-gray-800">
              Selected date range
            </span>
          </div>

          {/* Teams Dropdown */}
          <div className="relative">
            <select
              className="
                appearance-none
                border rounded-md px-3 py-2
                text-sm
                bg-gray-100 shadow-sm
                pr-8 outline-none
                text-gray-700
              "
            >
              <option>All Teams</option>
              <option>Sales Team</option>
              <option>Marketing Team</option>
              <option>Product Team</option>
            </select>

            <svg
              className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          {/* Agents Dropdown */}
          <div className="relative">
            <select
              className="
                appearance-none
                border rounded-md px-3 py-2
                text-sm
                bg-gray-100 shadow-sm
                pr-8 outline-none
                text-gray-700
              "
            >
              <option>All Agents</option>
              <option>Emily Davis</option>
              <option>John Doe</option>
              <option>Sarah Lee</option>
            </select>

            <svg
              className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        {/* Right Buttons */}
        <div className="flex flex-wrap gap-3 items-center ml-auto">
          <button
            className="
              inline-flex items-center gap-2
              border rounded-md px-4 py-2 
              text-sm font-medium bg-white text-gray-800
              shadow-sm hover:bg-gray-100
              transition-all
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
              className="w-4 h-4 text-gray-600"
            >
              <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path>
            </svg>
            More Filters
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-md text-[13px] bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow hover:opacity-90 transition">
            <Download size={14} />
            Export All
          </button>
        </div>
      </div>
    </div>
  );
}

function TopCards() {
  return (
    <div className="grid grid-cols-4 gap-4 mt-6">
      <ReportCard
        icon={<BarChart3 size={16} className="text-sky-700" />}
        title="SLA Report"
        subtitle="Service level metrics"
        chipBg="bg-[#EEF8FF]"
      />

      <ReportCard
        icon={<User2 size={16} className="text-emerald-600" />}
        title="Agent Scorecard"
        subtitle="Performance summary"
        chipBg="bg-[#F0FEF6]"
      />
      <ReportCard
        icon={<TrendingUp size={16} className="text-violet-600" />}
        title="Trend Analysis"
        subtitle="Historical patterns"
        chipBg="bg-[#FBF5FF]"
      />
      <ReportCard
        icon={<Target size={16} className="text-orange-600" />}
        title="Compliance Report"
        subtitle="Violations & audits"
        chipBg="bg-[#FFF6ED]"
      />
    </div>
  );
}

/* ---------------- SLA PERFORMANCE CARD ---------------- */
function SLAPerformanceSection() {
  return (
    <div className="mt-8 bg-white rounded-xl border border-[#E6E9EE]">
      <SectionHeader
        title="SLA Performance"
        icon={<BarChart3 size={18} className="text-gray-600" />}
      />

      <div className="p-6 space-y-3">
        <SLAItem
          title="First Response Time"
          target="< 30 sec"
          actual="24 sec"
          pass
        />
        <SLAItem
          title="Average Handle Time"
          target="< 15 min"
          actual="14:32 min"
          pass
        />
        <SLAItem title="Resolution Rate" target="> 85%" actual="89%" pass />
        <SLAItem title="Escalation Rate" target="< 10%" actual="7.2%" pass />
      </div>
    </div>
  );
}

/* ---------------- SCORECARD TABLE ---------------- */
function AgentScorecardSection() {
  const rows = [
    ["John Anderson", 142, "92%", 48, "4.8"],
    ["Emily Davis", 168, "88%", 52, "4.6"],
    ["Michael Brown", 134, "85%", 41, "4.5"],
    ["Sarah Johnson", 156, "94%", 58, "4.9"],
    ["James Miller", 129, "82%", 38, "4.3"],
  ];

  return (
    <div className="mt-8 bg-white rounded-xl border border-[#E6E9EE] overflow-hidden">
      <SectionHeader
        title="Agent Performance Scorecard"
        icon={<Users size={18} className="text-gray-600" />}
        csv
      />

      <table className="w-full text-[13px]">
        <thead className="bg-[#F3F4F6] text-gray-600">
          <tr>
            <Th>Agent Name</Th>
            <Th>Total Calls</Th>
            <Th>Avg QA Score</Th>
            <Th>Conversions</Th>
            <Th>Satisfaction</Th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
              <Td>{r[0]}</Td>
              <Td>{r[1]}</Td>
              <Td>
                <span className="inline-block px-2 py-1 text-[12px] bg-[#EEF7FF] text-[#2563EB] rounded-md">
                  {r[2]}
                </span>
              </Td>
              <Td>{r[3]}</Td>
              <Td>
                <span className="text-yellow-600 font-semibold">{r[4]}</span>
                <span className="text-yellow-500 ml-1">★</span>
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- CHART WRAPPER ---------------- */
function ChartCard({ title, children }) {
  return (
    <div className="bg-white border border-[#E6E9EE] rounded-xl p-5">
      <h2 className="text-[15px] font-semibold text-gray-800 mb-4">{title}</h2>
      {children}
    </div>
  );
}

/* ---------------- SCHEDULED REPORTS ---------------- */
function ScheduledReports() {
  const items = [
    {
      title: "Weekly Performance Summary",
      subtitle: "Every Monday at 9:00 AM",
      status: "Active",
    },
    {
      title: "Monthly Compliance Report",
      subtitle: "First day of each month at 8:00 AM",
      status: "Active",
    },
    {
      title: "Daily Agent Scorecard",
      subtitle: "Every day at 6:00 PM",
      status: "Paused",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-xl border border-[#E6E9EE] p-6">
      <h2 className="text-[15px] font-semibold text-gray-800 mb-4">
        Scheduled Reports
      </h2>

      <div className="space-y-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]"
          >
            <div>
              <p className="font-medium text-[14px] text-gray-800">
                {item.title}
              </p>
              <p className="text-[12px] text-gray-500">{item.subtitle}</p>
            </div>

            <span
              className={`px-3 py-1 text-[12px] rounded-full ${
                item.status === "Active"
                  ? "bg-[#E6FFF5] text-[#0F9F84]"
                  : "bg-[#EEEFF0] text-gray-600"
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */
function DropdownMain({ icon, label }) {
  return (
    <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white text-[13px] shadow-sm">
      {icon}
      <span className="text-sm text-gray-700">{label}</span>
    </div>
  );
}

function Dropdown({ label }) {
  return (
    <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white text-[13px] shadow-sm">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-gray-400">▾</span>
    </div>
  );
}

function ReportCard({ icon, title, subtitle, chipBg }) {
  return (
    <div className="border rounded-xl bg-white p-4 hover:shadow-sm transition cursor-pointer">
      {/* Icon small & above text, left-aligned */}
      <div
        className={`w-7 h-7 flex items-center justify-center rounded-md ${chipBg}`}
      >
        {icon}
      </div>

      <p className="text-[14px] font-medium text-[#111827] mt-2">{title}</p>
      <p className="text-[12px] text-gray-500">{subtitle}</p>
    </div>
  );
}

function SectionHeader({ title, icon, csv }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-[#EEF0F3]">
      <div className="flex items-center gap-3 text-[15px] font-semibold text-[#111827]">
        {icon}
        {title}
      </div>

      <button className="flex items-center gap-2 border px-3 py-1.5 rounded-md text-[13px] bg-white shadow-sm">
        <Download size={14} />
        {csv ? "Export CSV" : "Export PDF"}
      </button>
    </div>
  );
}

function SLAItem({ title, target, actual, pass }) {
  return (
    <div className="flex items-center justify-between bg-[#F6FBFD] rounded-md px-4 py-4">
      <div>
        <p className="font-medium text-[14px] text-[#0F172A] mb-1">{title}</p>
        <p className="text-gray-500 text-[12px]">
          Target: <span className="font-medium text-gray-700">{target}</span>
          <span className="mx-2 text-gray-300">•</span>
          Actual: <span className="font-medium text-gray-700">{actual}</span>
        </p>
      </div>

      <span
        className={`text-[12px] px-3 py-1 rounded-md ${
          pass ? "bg-[#E6FFFA] text-[#0F9F84]" : "bg-[#FFF5F5] text-[#E11D48]"
        }`}
      >
        {pass ? "Pass" : "Fail"}
      </span>
    </div>
  );
}

function Th({ children }) {
  return <th className="text-left py-3 px-6 font-medium">{children}</th>;
}

function Td({ children }) {
  return <td className="py-4 px-6">{children}</td>;
}
