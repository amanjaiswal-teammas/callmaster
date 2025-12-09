import React, { useState } from "react";

// === Calls Data (unchanged) ===
const callsData = [
  {
    id: "CALL-12891",
    customer: "Sarah Mitchell",
    phone: "+1 (555) 123-4567",
    date: "2025-11-14 09:23 AM",
    agent: "John Anderson",
    type: "Sales",
    sentiment: 87,
    duration: "12:34",
    result: "Converted",
    flags: ["High Value"],
  },
  {
    id: "CALL-12890",
    customer: "Robert Chen",
    phone: "+1 (555) 234-5678",
    date: "2025-11-14 09:15 AM",
    agent: "Emily Davis",
    type: "Support",
    sentiment: 32,
    duration: "18:42",
    result: "Escalated",
    flags: ["Compliance Issue", "Escalation"],
  },
  {
    id: "CALL-12889",
    customer: "Jennifer Lopez",
    phone: "+1 (555) 345-6789",
    date: "2025-11-14 08:47 AM",
    agent: "Michael Brown",
    type: "Inbound",
    sentiment: 65,
    duration: "08:15",
    result: "Resolved",
    flags: [],
  },
  {
    id: "CALL-12888",
    customer: "David Wilson",
    phone: "+1 (555) 456-7890",
    date: "2025-11-13 04:32 PM",
    agent: "Sarah Johnson",
    type: "Outbound",
    sentiment: 78,
    duration: "15:20",
    result: "Converted",
    flags: ["Follow-up Required"],
  },
  {
    id: "CALL-12887",
    customer: "Lisa Anderson",
    phone: "+1 (555) 567-8901",
    date: "2025-11-13 03:18 PM",
    agent: "James Miller",
    type: "Support",
    sentiment: 58,
    duration: "11:05",
    result: "Resolved",
    flags: ["Technical Issue"],
  },
  {
    id: "CALL-12886",
    customer: "Mark Thompson",
    phone: "+1 (555) 678-9012",
    date: "2025-11-13 02:45 PM",
    agent: "Emily Davis",
    type: "Sales",
    sentiment: 41,
    duration: "22:18",
    result: "Not Resolved",
    flags: ["Price Objection", "Lost Deal"],
  },
  {
    id: "CALL-12885",
    customer: "Amanda Garcia",
    phone: "+1 (555) 789-0123",
    date: "2025-11-13 01:12 PM",
    agent: "John Anderson",
    type: "Inbound",
    sentiment: 92,
    duration: "07:33",
    result: "Resolved",
    flags: ["Great Closing"],
  },
  {
    id: "CALL-12884",
    customer: "Kevin Martinez",
    phone: "+1 (555) 890-1234",
    date: "2025-11-13 11:28 AM",
    agent: "Michael Brown",
    type: "Support",
    sentiment: 67,
    duration: "13:47",
    result: "Resolved",
    flags: [],
  },
]; // keep your original array here


function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center w-full bg-gray-100 border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-5 h-5 text-slate-400"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0011 11z"
        />
      </svg>

      <input
        className="ml-3 w-full bg-transparent outline-none text-sm placeholder-slate-500"
        placeholder="Search by customer, agent, or call ID..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}


function Dropdown({ label, value, onChange, options }) {
  return (
    <div className="relative bg-gray-100 rounded-xl border border-slate-200 shadow-sm">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none px-4 py-3 pr-10 bg-transparent rounded-xl text-sm focus:ring-0 focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>

      <svg
        className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}


function FilterButton() {
  return (
<button className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm flex items-center gap-2 shadow-sm">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 text-slate-600"
  >
    <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path>
  </svg>
  More Filters
</button>

  );
}

// === Badges styled to match Figma ===
function SentimentBadge({ value }) {
  const positive = value >= 70;
  const neutral = value >= 45 && value < 70;
  const negative = value < 45;

  let cls = "bg-slate-100 text-slate-600";
  if (positive) cls = "bg-emerald-50 text-emerald-600";
  else if (neutral) cls = "bg-blue-50 text-blue-600";
  else if (negative) cls = "bg-red-50 text-red-600";

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${cls}`}
    >
      {value}%
    </span>
  );
}

function ResultBadge({ result }) {
  const map = {
    Converted: "bg-emerald-50 text-emerald-600",
    Resolved: "bg-emerald-50 text-emerald-600",
    Escalated: "bg-amber-50 text-amber-600",
    "Not Resolved": "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${map[result]}`}
    >
      {result}
    </span>
  );
}

// === MAIN COMPONENT ===
export default function Calls() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [sentimentFilter, setSentimentFilter] = useState("All Sentiment");

  const filtered = callsData.filter((c) => {
    if (typeFilter !== "All Types" && c.type !== typeFilter) return false;
    if (sentimentFilter === "Positive" && !(c.sentiment >= 70)) return false;
    if (
      sentimentFilter === "Neutral" &&
      !(c.sentiment >= 45 && c.sentiment < 70)
    )
      return false;
    if (sentimentFilter === "Negative" && !(c.sentiment < 45)) return false;

    if (
      query &&
      !(
        c.id.toLowerCase().includes(query.toLowerCase()) ||
        c.customer.toLowerCase().includes(query.toLowerCase()) ||
        c.agent.toLowerCase().includes(query.toLowerCase())
      )
    )
      return false;

    return true;
  });

  return (
    <div className="p-6 min-h-screen text-slate-700">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Calls</h1>
          <p className="text-sm text-slate-500 mt-2">Manage and analyze all calls</p>
        </div>

        <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-9 0V3m0 13.5l4.5-4.5m-4.5 4.5l-4.5-4.5"
            />
          </svg>
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <SearchBar value={query} onChange={setQuery} />
          </div>

          <Dropdown
            label="Sentiment"
            value={sentimentFilter}
            onChange={setSentimentFilter}
            options={["All Sentiment", "Positive", "Neutral", "Negative"]}
          />

          <Dropdown
            label="Types"
            value={typeFilter}
            onChange={setTypeFilter}
            options={["All Types", "Sales", "Support", "Inbound", "Outbound"]}
          />

          <FilterButton />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white border-b">
            <tr>
              {["Call ID", "Customer", "Date & Time", "Agent", "Type", "Sentiment", "Duration", "Result", "Flags"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-6 py-4 text-xs font-medium text-slate-500 tracking-wide"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 text-sm text-blue-600 font-medium cursor-pointer">{c.id}</td>

                <td className="px-6 py-4 text-sm">
                  <div className="font-medium text-slate-700">{c.customer}</div>
                  <div className="text-xs text-slate-500">{c.phone}</div>
                </td>

                <td className="px-6 py-4 text-sm text-slate-700">{c.date}</td>
                <td className="px-6 py-4 text-sm text-slate-700">{c.agent}</td>

                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">{c.type}</span>
                </td>

                <td className="px-6 py-4 text-sm">
                  <SentimentBadge value={c.sentiment} />
                </td>

                <td className="px-6 py-4 text-sm text-slate-700">{c.duration}</td>

                <td className="px-6 py-4 text-sm">
                  <ResultBadge result={c.result} />
                </td>

                <td className="px-6 py-4 text-sm flex flex-wrap gap-2">
                  {c.flags.map((f, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
           {/* Footer */}
        <div className="py-6 flex items-center justify-between">
          <div className="text-sm text-slate-500">
            Showing {filtered.length} of {callsData.length} calls
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm">
              Previous
            </button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm">
              Next
            </button>
          </div>
        </div>
    </div>
  );
}