import React, { useEffect, useState } from "react";
import { createProject, fetchProjects } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

const ProjectList = () => {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  const load = async () => {
    const data = await fetchProjects(token);
    setProjects(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await createProject(token, form);
    setForm({ name: "", description: "" });
    await load();
    setLoading(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-3">Projects</h2>
        <div className="space-y-2">
          {projects.map((project) => (
            <Link
              key={project._id}
              to={`/projects/${project._id}`}
              className="block border rounded px-3 py-2 hover:border-indigo-500"
            >
              <div className="font-semibold text-gray-800">{project.name}</div>
              <p className="text-sm text-gray-600 line-clamp-2">
                {project.description || "No description"}
              </p>
            </Link>
          ))}
          {!projects.length && (
            <p className="text-sm text-gray-500">No projects yet.</p>
          )}
        </div>
      </div>
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-semibold mb-3">Create Project</h2>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              className="w-full border rounded px-3 py-2"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white rounded py-2 hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProjectList;
