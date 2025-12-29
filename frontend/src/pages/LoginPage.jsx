import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (payload) => {
    setLoading(true);
    await login(payload);
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white px-4">
      <div className="space-y-4 text-center mb-4">
        <div className="text-2xl font-semibold">TaskFlow Login</div>
        <p className="text-gray-600 text-sm">
          Manage tasks collaboratively with real-time updates.
        </p>
      </div>
      <div className="w-full flex justify-center">
        <div className="space-y-3">
          <AuthForm mode="login" onSubmit={handleLogin} isLoading={loading} />
          <p className="text-sm text-gray-600 text-center">
            New here?{" "}
            <Link to="/register" className="text-indigo-600 font-semibold">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
