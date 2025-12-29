import httpStatus from "http-status";
import { Task } from "../models/Task.js";
import { Project } from "../models/Project.js";

const ensureProjectAccess = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) return null;
  const isMember =
    project.owner.equals(userId) || project.members.some((m) => m.equals(userId));
  return isMember ? project : null;
};

export const createTask = async (req, res) => {
  const { projectId } = req.params;
  const project = await ensureProjectAccess(projectId, req.user._id);
  if (!project) {
    return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
  }

  try {
    const task = await Task.create({
      ...req.body,
      project: projectId,
      createdBy: req.user._id
    });
    req.app.get("io").to(projectId).emit("task:created", task);
    return res.status(httpStatus.CREATED).json(task);
  } catch (err) {
    return res
      .status(httpStatus.BAD_REQUEST)
      .json({ message: "Could not create task" });
  }
};

export const listTasks = async (req, res) => {
  const { projectId } = req.params;
  const project = await ensureProjectAccess(projectId, req.user._id);
  if (!project) {
    return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
  }
  const tasks = await Task.find({ project: projectId })
    .populate("assignedTo", "name email")
    .sort({ dueDate: 1 });
  return res.json(tasks);
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) {
    return res.status(httpStatus.NOT_FOUND).json({ message: "Not found" });
  }
  const project = await ensureProjectAccess(task.project, req.user._id);
  if (!project) {
    return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
  }

  Object.assign(task, req.body);
  await task.save();
  req.app.get("io").to(task.project.toString()).emit("task:updated", task);
  return res.json(task);
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) {
    return res.status(httpStatus.NOT_FOUND).json({ message: "Not found" });
  }
  const project = await ensureProjectAccess(task.project, req.user._id);
  if (!project) {
    return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
  }
  await task.deleteOne();
  req.app.get("io")
    .to(task.project.toString())
    .emit("task:deleted", { id: task._id });
  return res.json({ message: "Deleted" });
};
