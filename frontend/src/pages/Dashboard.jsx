import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import {
  Phone,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Check,
  TrendingUpIcon,
  XCircle,
} from "lucide-react";

export default function Dashboard() {
  const sentimentTrend = [
    { date: "Nov 7", negative: 22, neutral: 48, positive: 65 },
    { date: "Nov 8", negative: 18, neutral: 45, positive: 72 },
    { date: "Nov 9", negative: 24, neutral: 52, positive: 68 },
    { date: "Nov 10", negative: 16, neutral: 41, positive: 78 },
    { date: "Nov 11", negative: 20, neutral: 50, positive: 71 },
    { date: "Nov 12", negative: 14, neutral: 42, positive: 82 },
    { date: "Nov 13", negative: 18, neutral: 46, positive: 75 },
    { date: "Nov 14", negative: 12, neutral: 44, positive: 85 },
  ];

  const teamComparison = [
    { team: "Sales", avgScore: 120, calls: 480 },
    { team: "Support", avgScore: 130, calls: 520 },
    { team: "BPO", avgScore: 90, calls: 280 },
  ];

  const topThemes = [
    { theme: "Billing Issue", count: 187 },
    { theme: "Product Demo", count: 156 },
    { theme: "Technical Support", count: 142 },
    { theme: "Price Negotiation", count: 98 },
    { theme: "Cancellation Request", count: 76 },
    { theme: "Feature Request", count: 64 },
  ];

  const stats = [
    {
      label: "Active Agents",
      value: 47,
      icon: <Users size={18} />,
      color: "#2563EB",
    },
    {
      label: "Resolved",
      value: 892,
      icon: <Check size={18} />,
      color: "#2563EB",
    },
    {
      label: "Conversions",
      value: 234,
      icon: <TrendingUpIcon size={18} />,
      color: "#2563EB",
    },
    {
      label: "Escalations",
      value: 45,
      icon: <XCircle size={18} />,
      color: "#F97316",
    },
  ];

  return (
    <div className="min-h-screen text-[#0D1C2E] p-6">
      {/* Header */}
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <p className="text-sm text-[#6B7280] mt-2 mb-6">Call Intelligence Overview</p>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {/* 1: Total Calls */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-gray-500">Total Calls</p>
            <p className="text-2xl font-semibold mt-1">1,247</p>
            <p className="text-[13px] text-[#059669] mt-2">
              +12% from last week
            </p>
          </div>

          <div className="bg-[#E6F0FF] p-3 rounded-xl">
            <Phone className="text-[#2563EB]" size={22} />
          </div>
        </div>

        {/* 2: Sentiment */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-gray-500">Sentiment</p>
            <p className="text-2xl font-semibold mt-1 flex gap-2">
              <span className="text-green-600">548</span>
              <span className="text-gray-400">/ 482 /</span>
              <span className="text-red-500">217</span>
            </p>
            <p className="text-[13px] text-[#059669] mt-2">44% positive rate</p>
          </div>

          <div className="bg-[#E6FCF0] p-3 rounded-xl">
            <TrendingUp className="text-[#059669]" size={22} />
          </div>
        </div>

        {/* 3: Avg Duration */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-gray-500">Avg Duration</p>
            <p className="text-2xl font-semibold mt-1">14:32</p>
            <p className="text-[13px] text-[#45556c] mt-2">-8% improvement</p>
          </div>

          <div className="bg-[#F4EBFF] p-3 rounded-xl">
            <Clock className="text-[#7C3AED]" size={22} />
          </div>
        </div>

        {/* 4: Script Adherence */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-gray-500">Script Adherence</p>
            <p className="text-2xl font-semibold mt-1">87%</p>
            <p className="text-[13px] text-[#059669] mt-2">Above target</p>
          </div>

          <div className="bg-[#E6FCF0] p-3 rounded-xl">
            <CheckCircle className="text-[#059669]" size={22} />
          </div>
        </div>
      </div>

      {/* ALERT */}
      <div className="bg-[#FFF7ED] border border-[#FBD7A8] rounded-xl p-4 mb-6 flex items-center gap-4">
        <AlertTriangle className="text-[#F97316]" size={20} />
        <div>
          <p className="text-sm font-medium text-[#1F2937]">
            23 compliance violations detected this week
          </p>
          <p className="text-xs text-[#6B7280] mt-1">
            Review flagged calls in QA & Compliance section
          </p>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SENTIMENT TREND */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6">
          <h3 className="text-base font-medium mb-4">Sentiment Trend</h3>

          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={sentimentTrend}
                margin={{ top: 10, right: 30, left: 0, bottom: 30 }}
              >
                {/* GRID */}
                <CartesianGrid
                  stroke="#E6E9EE"
                  strokeDasharray="3 3"
                  vertical={true}
                  horizontal={true}
                />

                {/* AXES */}
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={{ stroke: "#CBD5E1" }}
                  tickLine={{ stroke: "#CBD5E1" }}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={{ stroke: "#CBD5E1" }}
                  tickLine={{ stroke: "#CBD5E1" }}
                />

                {/* TOOLTIP */}
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #E6E9EE",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                />

                {/* LINES */}
                <Line
                  type="monotone"
                  dataKey="negative"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{
                    r: 4,
                    stroke: "#EF4444",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="neutral"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  dot={{
                    r: 4,
                    stroke: "#94A3B8",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="positive"
                  stroke="#14B8A6"
                  strokeWidth={2}
                  dot={{
                    r: 4,
                    stroke: "#14B8A6",
                    strokeWidth: 2,
                    fill: "#fff",
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
            {/* CUSTOM LEGEND (BOTTOM CENTER) */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center space-x-6 text-sm">
              {/* NEGATIVE */}
              <div className="flex items-center space-x-1">
                <svg width="14" height="14" viewBox="0 0 32 32">
                  <path
                    strokeWidth="4"
                    fill="none"
                    stroke="#ef4444"
                    d="M0,16h10.666666666666666
        A5.333333333333333,5.333333333333333,0,1,1,21.333333333333332,16
        H32M21.333333333333332,16
        A5.333333333333333,5.333333333333333,0,1,1,10.666666666666666,16"
                  />
                </svg>
                <span className="text-[#EF4444]">Negative</span>
              </div>

              {/* NEUTRAL */}
              <div className="flex items-center space-x-1">
                <svg width="14" height="14" viewBox="0 0 32 32">
                  <path
                    strokeWidth="4"
                    fill="none"
                    stroke="#94a3b8"
                    d="M0,16h10.666666666666666
        A5.333333333333333,5.333333333333333,0,1,1,21.333333333333332,16
        H32M21.333333333333332,16
        A5.333333333333333,5.333333333333333,0,1,1,10.666666666666666,16"
                  />
                </svg>
                <span className="text-[#94A3B8]">Neutral</span>
              </div>

              {/* POSITIVE */}
              <div className="flex items-center space-x-1">
                <svg width="14" height="14" viewBox="0 0 32 32">
                  <path
                    strokeWidth="4"
                    fill="none"
                    stroke="#14b8a6"
                    d="M0,16h10.666666666666666
        A5.333333333333333,5.333333333333333,0,1,1,21.333333333333332,16
        H32M21.333333333333332,16
        A5.333333333333333,5.333333333333333,0,1,1,10.666666666666666,16"
                  />
                </svg>
                <span className="text-[#14B8A6]">Positive</span>
              </div>
            </div>
          </div>
        </div>

        {/* TEAM COMPARISON */}
        <div className="bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6">
          <h3 className="text-base font-medium mb-4">Team Comparison</h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamComparison}>
                <CartesianGrid stroke="#E6E9EE" strokeDasharray="3 3" />
                <XAxis
                  dataKey="team"
                  tick={{ fill: "#6B7280", fontSize: 12 }}
                />
                <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} />
                <Legend />
                <Bar dataKey="avgScore" fill="#14B8A6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="calls" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* TOP THEMES */}
        <div className="col-span-2 bg-white rounded-2xl border border-[#E6E9EE] shadow-sm p-6">
          <h3 className="text-base font-medium mb-4">
            Top Themes / Topics Detected
          </h3>

          <div className="space-y-4">
            {topThemes.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-4">
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg text-sm font-medium text-[#2563EB]">
                    {item.count}
                  </span>

                  <span className="w-40 text-sm">{item.theme}</span>

                  <div className="flex-1 bg-gray-200 h-3 rounded-full">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-teal-500 shadow-md"
                      style={{ width: `${(item.count / 200) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QUICK STATS */}
        <div className="bg-white rounded-xl border text-slate-900">
          {/* Header */}
          <div className="px-6 pt-6 pb-4 border-b">
            <h4 className="text-base font-semibold">Quick Stats</h4>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-4">
            {stats.map(({ label, value, icon, color }, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4" style={{ color }}>
                    {icon}
                  </span>
                  <span className="text-slate-700 text-sm">{label}</span>
                </div>

                <span className="text-slate-900 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
