import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Swal from "sweetalert2";   // ✅ use only Swal

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/dashboard" replace />;

  // 🔐 LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      Swal.fire({
        title: "Error",
        text: "Please enter email and password",
        icon: "error",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("/api/auth/login", { email, password });

      if (res.data.success) {
        login(res.data);

        Swal.fire({
          title: "Success",
          text: `Welcome, ${res.data.user.name}! 👋`,
          icon: "success",
          confirmButtonColor: "#0d9488",
        }).then(() => {
          navigate("/dashboard");
        });
      }
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.response?.data?.message || "Login failed",
        icon: "error",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔐 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    const userEmail = prompt("Enter your registered email");
    if (!userEmail) return;

    const newPassword = prompt("Enter new password");
    if (!newPassword) return;

    try {
      const res = await axios.post("/api/auth/reset-password", {
        email: userEmail,
        newPassword,
      });

      if (res.data.success) {
        Swal.fire({
          title: "Success",
          text: "Password updated successfully",
          icon: "success",
        });
      }
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.response?.data?.message || "Error",
        icon: "error",
      });
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(to bottom, #0d9488 50%, #f3f4f6 50%)" }}
    >
      <h1 className="text-white text-3xl mb-8 font-medium" style={{ fontFamily: "cursive" }}>
        Employee Management System
      </h1>

      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hr@company.com"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-teal-600"
              />
              Remember me
            </label>

            <span
              onClick={handleForgotPassword}
              className="text-teal-600 hover:underline cursor-pointer"
            >
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold rounded-md"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* Register */}
        <div className="mt-5 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-teal-600 font-medium cursor-pointer hover:underline"
          >
            Create Account
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;