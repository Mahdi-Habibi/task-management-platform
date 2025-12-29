import React, { useState } from "react";

const AuthForm = ({ mode = "login", onSubmit, isLoading }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 space-y-4 w-full max-w-md"
    >
      <h1 className="text-xl font-semibold text-gray-800">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </h1>
      {mode === "register" && (
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Name</label>
          <input
            className="w-full border rounded px-3 py-2"
            name="name"
            required
            onChange={handleChange}
            value={form.name}
          />
        </div>
      )}
      <div className="space-y-1">
        <label className="text-sm text-gray-600">Email</label>
        <input
          className="w-full border rounded px-3 py-2"
          type="email"
          name="email"
          required
          onChange={handleChange}
          value={form.email}
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm text-gray-600">Password</label>
        <input
          className="w-full border rounded px-3 py-2"
          type="password"
          name="password"
          required
          onChange={handleChange}
          value={form.password}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white rounded py-2 hover:bg-indigo-700 disabled:opacity-60"
      >
        {isLoading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
      </button>
    </form>
  );
};

export default AuthForm;
