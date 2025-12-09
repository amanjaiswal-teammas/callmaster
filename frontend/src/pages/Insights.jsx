// Insights.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const topicData = [
  { name: "Billing Issues", value: 290 },
  { name: "Product Support", value: 260 },
  { name: "Feature Requests", value: 200 },
  { name: "Technical Problems", value: 180 },
  { name: "Account Management", value: 150 },
  { name: "Cancellations", value: 110 },
  { name: "Pricing Questions", value: 75 },
];

const sentimentPie = [
  { name: "Positive", value: 548 },
  { name: "Neutral", value: 482 },
  { name: "Negative", value: 217 },
];

const sentimentLine = [
  { date: "Nov 7", positive: 70, neutral: 45, negative: 22 },
  { date: "Nov 8", positive: 75, neutral: 48, negative: 20 },
  { date: "Nov 9", positive: 72, neutral: 55, negative: 25 },
  { date: "Nov 10", positive: 80, neutral: 40, negative: 18 },
  { date: "Nov 11", positive: 77, neutral: 50, negative: 22 },
  { date: "Nov 12", positive: 83, neutral: 47, negative: 20 },
  { date: "Nov 13", positive: 79, neutral: 52, negative: 24 },
  { date: "Nov 14", positive: 88, neutral: 50, negative: 19 },
];

const stats = [
  { title: "Objections Raised", value: 234 },
  { title: "Questions Asked", value: 567 },
  { title: "Positive Feedback", value: 412 },
  { title: "Complaints", value: 156 },
];

const processBars = [
  { name: "Opening Script", percent: 94, delta: "+12% conversion" },
  { name: "Needs Discovery", percent: 87, delta: "+8% conversion" },
  { name: "Product Demo", percent: 76, delta: "+15% conversion" },
  { name: "Objection Handling", percent: 82, delta: "+10% conversion" },
  { name: "Closing Attempt", percent: 71, delta: "+18% conversion" },
];

const COLORS = ["#1CC6A7", "#95A0B5", "#FF6B6B"]; // positive, neutral, negative (pie)

function StatCard({ title, value }) {
  return (
    <div className="bg-white/60 rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-3">{value}</div>
    </div>
  );
}

function ProcessBar({ name, percent, delta }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-1/4 text-sm text-gray-600">{name}</div>
      <div className="w-3/4">
        <div className="bg-gray-100 rounded-full h-3">
          <div
            className="rounded-full h-3"
            style={{
              width: `${percent}%`,
              background: "linear-gradient(90deg, #1E90FF 0%, #1CC6A7 100%)",
            }}
          />
        </div>
      </div>
      <div className="w-24 text-right text-xs text-gray-500">{percent}%</div>
      <div className="ml-3 text-xs text-slate-500">{delta}</div>
    </div>
  );
}

export default function Insights() {
  return (
    <div className="min-h-screen p-6 text-gray-700">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Insights</h1>
            <p className="text-sm text-gray-500 mt-2">
              AI-powered analytics and intelligence
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Custom Select */}
            <div className="relative">
              <select
                className="
        appearance-none
        border border-gray-300
        rounded-md
        px-3 py-2
        text-sm
        bg-white
        pr-8
        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
      "
              >
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
              </select>

              {/* Custom Arrow */}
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

            {/* Export Button */}
            <button
              className="
      inline-flex items-center gap-2
      border border-gray-300
      bg-white
      rounded-md
      px-4 py-2
      text-sm
      hover:bg-gray-100
      transition
    "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path d="M12 15V3" />
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
              </svg>
              Export
            </button>
          </div>
        </div>

        {/* Topic Intelligence - horizontal bar chart */}
        <div className="bg-white rounded-xl border border-[#E6E9EE] shadow-sm p-6 mb-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            {/* LEFT SIDE — ICON + TITLE */}
            <h4 className="flex items-center gap-2 text-slate-900 leading-none text-[15px] font-semibold">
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
                className="lucide lucide-message-circle w-5 h-5 text-slate-700"
              >
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
              </svg>
              Topic Intelligence
            </h4>

            {/* RIGHT SIDE — BUTTON */}
            <button
              className="
      inline-flex items-center justify-center
      whitespace-nowrap text-sm font-medium
      h-8 px-3 rounded-md
      text-slate-600 hover:text-slate-900
      hover:bg-slate-100 transition-all
      focus-visible:ring-2 focus-visible:ring-slate-300
    "
            >
              View All Topics
            </button>
          </div>

          {/* Chart */}
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topicData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 5, bottom: 5 }}
              >
                {/* Background Grid */}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E6E9EE"
                />

                {/* Axis */}
                <XAxis type="number" tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fill: "#334155", fontSize: 13 }}
                  width={150}
                />

                {/* Tooltip */}
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E2E8F0",
                  }}
                />

                {/* Gradient Colors */}
                <defs>
                  <linearGradient id="barGradient" x1="0" x2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#14B8A6" />
                  </linearGradient>
                </defs>

                {/* Bars */}
                <Bar
                  dataKey="value"
                  fill="url(#barGradient)"
                  barSize={22}
                  radius={[8, 8, 8, 8]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment row: pie + line */}
        <div className="grid grid-cols-12 gap-4 mb-6">
          {/* ================== SENTIMENT DISTRIBUTION ================== */}
          <div className="col-span-6 bg-white rounded-2xl p-6 border border-[#E6EAF0] shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="text-slate-700"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 7h6v6"></path>
                <path d="m22 7-8.5 8.5-5-5L2 17"></path>
              </svg>

              <h3 className="text-base font-medium text-slate-800">
                Sentiment Distribution
              </h3>
            </div>

            {/* CHART WRAPPER – reduced height */}
            <div className="relative flex items-center justify-center py-2">
              {/* DONUT CHART */}
              <div style={{ width: 290, height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentPie}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      innerRadius={45}
                      paddingAngle={2}
                      labelLine={false}
                    >
                      {sentimentPie.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                          stroke="#fff"
                          strokeWidth={1}
                        />
                      ))}
                    </Pie>

                    {/* Clean simple tooltip */}
                    <Tooltip />
                    <Legend
                      verticalAlign="bottom"
                      align="center"
                      iconType="circle"
                      wrapperStyle={{ fontSize: 12, marginTop: 10 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* SIDE LABELS LIKE FIGMA */}
              {/* LABELS */}
              <div className="absolute -top-1 text-xs font-medium text-[#0FAF9A]">
                Positive: 548
              </div>

              <div className="absolute left-0 bottom-6 text-xs text-slate-500">
                Neutral: 482
              </div>

              <div className="absolute right-0 bottom-6 text-xs text-red-500">
                Negative: 217
              </div>
            </div>
          </div>

          {/* ================== SENTIMENT TREND ================== */}
          <div className="col-span-6 bg-white rounded-2xl p-6 border border-[#E6EAF0] shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-medium text-slate-800">
                Sentiment Trend
              </h3>
            </div>

            {/* Line Chart */}
            <div style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={sentimentLine}
                  margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                  />
                  <YAxis
                    tick={{ fill: "#6b7280", fontSize: 11 }}
                    domain={[0, 100]}
                    ticks={[0, 25, 50, 75, 100]}
                  />
                  <Tooltip position={{ y: 20 }} />
                  <Legend verticalAlign="bottom" height={24} />
                  <Line
                    type="monotone"
                    dataKey="negative"
                    stroke="#FF6B6B"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="neutral"
                    stroke="#9CA3AF"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="positive"
                    stroke="#1CC6A7"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Agent Behavior Insights Card */}
        <div className="bg-white text-gray-900 flex flex-col gap-6 rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          {/* Header */}
          <div className="flex items-center gap-2">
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
              className="text-gray-600"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <circle cx="9" cy="7" r="4"></circle>
            </svg>

            <h4 className="text-sm font-medium">Agent Behavior Insights</h4>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Avg Talk Ratio */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-600 text-sm mb-2">Avg Talk Ratio</p>

              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "58%",
                      background: "linear-gradient(90deg,#2b8af6,#1CC6A7)",
                    }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-blue-600">Agent: 58%</span>
                <span className="text-slate-600">Customer: 42%</span>
              </div>
            </div>

            {/* Avg Interruptions */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-600 text-sm mb-1">Avg Interruptions</p>
              <p className="text-slate-900 mb-1">2.3 per call</p>

              <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium bg-yellow-100 text-yellow-700 border-yellow-200 text-xs">
                Needs Improvement
              </span>
            </div>

            {/* Silence Percentage */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-600 text-sm mb-1">Silence Percentage</p>
              <p className="text-slate-900 mb-1">8.5%</p>

              <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium bg-teal-100 text-teal-700 border-teal-200 text-xs">
                Optimal
              </span>
            </div>

            {/* Words per Minute */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-600 text-sm mb-1">Words per Minute</p>
              <p className="text-slate-900 mb-1">142 WPM</p>

              <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium bg-teal-100 text-teal-700 border-teal-200 text-xs">
                Good Pace
              </span>
            </div>
          </div>
        </div>

        {/* Customer Behavior Insights */}
        <div className="bg-white text-gray-900 flex flex-col gap-6 rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          {/* Header */}
          <div className="flex items-center gap-2">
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
              className="text-gray-700"
            >
              <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>
            </svg>

            <h4 className="text-sm font-medium">Customer Behavior Insights</h4>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-900 mb-1">234</p>
              <p className="text-slate-600 text-sm">Objections Raised</p>
            </div>

            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-900 mb-1">567</p>
              <p className="text-slate-600 text-sm">Questions Asked</p>
            </div>

            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-900 mb-1">412</p>
              <p className="text-slate-600 text-sm">Positive Feedback</p>
            </div>

            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-900 mb-1">156</p>
              <p className="text-slate-600 text-sm">Complaints</p>
            </div>
          </div>
        </div>

        {/* Process & Script Insights */}
        <div className="bg-white text-slate-900 flex flex-col gap-6 rounded-xl border">
          {/* Card Header */}
          <div className="px-6 pt-6 pb-6 border-b">
            <h4 className="leading-none text-slate-900 text-base font-semibold">
              Process & Script Insights
            </h4>
          </div>

          {/* Card Content */}
          <div className="px-6 pb-6 space-y-4">
            {processBars.map((p) => (
              <div key={p.name} className="space-y-2">
                {/* Row Header */}
                <div className="flex items-center justify-between">
                  <span className="text-slate-900 text-sm">{p.name}</span>

                  <div className="flex items-center gap-3">
                    {/* Badge */}
                    <span
                      className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 
              font-medium text-xs bg-blue-50 text-blue-700 border-blue-200"
                    >
                      {p.delta}
                    </span>

                    {/* Percent */}
                    <span className="text-slate-600 text-sm">{p.percent}%</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"
                    style={{ width: `${p.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
