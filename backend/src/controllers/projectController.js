import httpStatus from "http-status";
import { Project } from "../models/Project.js";
import { Task } from "../models/Task.js";

export const createProject = async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      owner: req.user._id,
      members: [req.user._id, ...(req.body.members || [])]
    });
    return res.status(httpStatus.CREATED).json(project);
  } catch (err) {
    return res
      .status(httpStatus.BAD_REQUEST)
      .json({ message: "Could not create project" });
  }
};

export const listProjects = async (req, res) => {
  const projects = await Project.find({
    $or: [{ owner: req.user._id }, { members: req.user._id }]
  }).sort({ updatedAt: -1 });
  return res.json(projects);
};

export const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(httpStatus.NOT_FOUND).json({ message: "Not found" });
  }
  return res.json(project);
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(httpStatus.NOT_FOUND).json({ message: "Not found" });
    }
    if (!project.owner.equals(req.user._id)) {
      return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
    }
    project.name = req.body.name ?? project.name;
    project.description = req.body.description ?? project.description;
    if (req.body.members) project.members = req.body.members;
    await project.save();
    return res.json(project);
  } catch (err) {
    return res
      .status(httpStatus.BAD_REQUEST)
      .json({ message: "Could not update project" });
  }
};

export const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(httpStatus.NOT_FOUND).json({ message: "Not found" });
  }
  if (!project.owner.equals(req.user._id)) {
    return res.status(httpStatus.FORBIDDEN).json({ message: "Forbidden" });
  }
  await Task.deleteMany({ project: project._id });
  await project.deleteOne();
  return res.json({ message: "Deleted" });
};
