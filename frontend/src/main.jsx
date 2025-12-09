import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Insights from "./pages/Insights.jsx";
import Calls from "./pages/Calls.jsx";
import QACompliance from "./pages/QACompliance.jsx";
import PlaylistsCoaching from "./pages/PlaylistsCoaching.jsx"
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Login / Signup Page */}
        <Route path="/" element={<Signup />} />

        {/* Layout with Sidebar + Navbar */}
        <Route path="/dashboard" element={<App />}>
          <Route index element={<Dashboard />} />
          <Route path="insights" element={<Insights />} />
          <Route path="calls" element={<Calls />} />
          <Route path="qa" element={<QACompliance />} />
          <Route path="reports" element={<Reports />} />
          <Route path="playlists" element={<PlaylistsCoaching />} />
          <Route path="settings" element={< Settings/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
