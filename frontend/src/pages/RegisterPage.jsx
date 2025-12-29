import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const RegisterPage = () => {
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (payload) => {
    setLoading(true);
    await register(payload);
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white px-4">
      <div className="space-y-4 text-center mb-4">
        <div className="text-2xl font-semibold">Create your TaskFlow account</div>
        <p className="text-gray-600 text-sm">
          Stay in sync with your team across projects.
        </p>
      </div>
      <div className="w-full flex justify-center">
        <div className="space-y-3">
          <AuthForm mode="register" onSubmit={handleRegister} isLoading={loading} />
          <p className="text-sm text-gray-600 text-center">
            Already registered?{" "}
            <Link to="/login" className="text-indigo-600 font-semibold">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
