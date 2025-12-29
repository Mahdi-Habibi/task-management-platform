import React, { useEffect, useMemo, useState } from "react";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask
} from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { createSocket } from "../utils/socket.js";

const statusColumns = [
  { key: "todo", label: "To Do" },
  { key: "in_progress", label: "In Progress" },
  { key: "done", label: "Done" }
];

const TaskBoard = ({ projectId }) => {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    category: "general"
  });

  const grouped = useMemo(() => {
    return statusColumns.reduce((acc, col) => {
      acc[col.key] = tasks.filter((t) => t.status === col.key);
      return acc;
    }, {});
  }, [tasks]);

  const load = async () => {
    const data = await fetchTasks(token, projectId);
    setTasks(data);
  };

  useEffect(() => {
    load();
    const socket = createSocket(token);
    socket.emit("join:project", projectId);

    socket.on("task:created", (task) => {
      if (task.project === projectId) setTasks((prev) => [...prev, task]);
    });
    socket.on("task:updated", (task) => {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
    });
    socket.on("task:deleted", ({ id }) => {
      setTasks((prev) => prev.filter((t) => t._id !== id));
    });

    return () => {
      socket.disconnect();
    };
  }, [projectId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createTask(token, projectId, form);
    setForm({
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
      category: "general"
    });
  };

  const toggleComplete = async (task) => {
    await updateTask(token, task._id, {
      status: task.status === "done" ? "todo" : "done",
      completed: !task.completed
    });
  };

  const handleDelete = async (task) => {
    await deleteTask(token, task._id);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="bg-white shadow rounded p-4 grid md:grid-cols-3 gap-4"
      >
        <div className="md:col-span-3">
          <label className="text-sm text-gray-600">Title</label>
          <input
            className="w-full border rounded px-3 py-2"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-gray-600">Description</label>
          <textarea
            className="w-full border rounded px-3 py-2"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Due Date</label>
          <input
            type="date"
            className="w-full border rounded px-3 py-2"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Priority</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div>
          <label className="text-sm text-gray-600">Category</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
        </div>
        <div className="md:col-span-3">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
            Add Task
          </button>
        </div>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {statusColumns.map((col) => (
          <div key={col.key} className="bg-white shadow rounded p-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">{col.label}</h3>
              <span className="text-xs text-gray-500">{grouped[col.key]?.length || 0}</span>
            </div>
            <div className="space-y-3">
              {grouped[col.key]?.map((task) => (
                <div
                  key={task._id}
                  className="border rounded p-3 hover:border-indigo-500 transition"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-800">{task.title}</h4>
                    <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                  <div className="text-xs text-gray-500 mt-2 space-y-1">
                    <div>Category: {task.category}</div>
                    {task.dueDate && (
                      <div>
                        Due {new Date(task.dueDate).toLocaleDateString("en-US")}
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex gap-2 text-sm">
                    <button
                      onClick={() => toggleComplete(task)}
                      className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-700"
                    >
                      {task.status === "done" ? "Reopen" : "Complete"}
                    </button>
                    <button
                      onClick={() => handleDelete(task)}
                      className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {!grouped[col.key]?.length && (
                <p className="text-sm text-gray-500">No tasks</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;
