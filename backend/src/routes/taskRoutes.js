import { Router } from "express";
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask
} from "../controllers/taskController.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.use(auth);
router.get("/projects/:projectId/tasks", listTasks);
router.post("/projects/:projectId/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

export default router;
