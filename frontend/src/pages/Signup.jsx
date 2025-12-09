import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Toast message state
  const [successMsg, setSuccessMsg] = useState("");

  // ✅ AUTO LOGIN IF REMEMBER ME WAS SAVED
  useEffect(() => {
    const localAuth = localStorage.getItem("auth");
    const sessionAuth = sessionStorage.getItem("auth");

    if (localAuth === "logged_in" || sessionAuth === "logged_in") {
      navigate("/dashboard");
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // 🔐 Demo login credentials
      if (email === "user@test.com" && password === "123456") {
        if (remember) {
          localStorage.setItem("auth", "logged_in");
        } else {
          sessionStorage.setItem("auth", "logged_in");
        }

        // ✅ Show login success toast
        setSuccessMsg("Login Successfully!");

        // Hide toast + redirect to dashboard
        setTimeout(() => {
          setSuccessMsg("");
          navigate("/dashboard");
        }, 1500);
      } else {
        setError("Invalid email or password");
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-6">
      {/* ✅ Success Toast (Top Right) */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
          {successMsg}
        </div>
      )}

      {/* CARD */}
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md transition-all">
        {/* Icon + Title */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-teal-500 shadow-md">
            <Shield className="text-white" size={36} />
          </div>

          <h1 className="text-2xl font-semibold mt-4">
            Call Intelligence Platform
          </h1>

          <p className="text-gray-500 text-base mt-2 text-center font-medium">
            Secure access to your analytics dashboard
          </p>
        </div>

        {/* FORM */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <p className="text-red-500 text-sm bg-red-100 p-2 rounded-lg text-center">
              {error}
            </p>
          )}

          {/* Email */}
          <div>
            <label className="block text-gray-700 text-sm mb-1 font-medium">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />

              <input
                type="email"
                placeholder="you@company.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 text-sm mb-1 font-medium">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                onChange={(e) => setPassword(e.target.value)}
              />

              <span
                className="absolute right-3 top-3 text-gray-500 cursor-pointer hover:text-black"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4"
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span className="text-gray-600 font-medium">Remember me</span>
            </label>

            <span className="text-blue-600 hover:underline cursor-pointer font-medium">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2 rounded-lg shadow-md hover:opacity-90 transition disabled:opacity-50 font-semibold"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Security line */}
          <div className="border-t mt-6 pt-3 flex items-center justify-center gap-2 text-gray-500 text-sm">
            <Shield size={16} />
            <p>Enterprise-grade 256-bit encryption</p>
          </div>
        </form>
      </div>

      <p className="text-center text-sm text-gray-500 mt-6">
        Need help? Contact your administrator
      </p>
    </div>
  );
}
