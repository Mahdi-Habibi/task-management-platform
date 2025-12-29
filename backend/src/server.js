import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import { config } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: config.clientOrigin, methods: ["GET", "POST", "PUT", "DELETE"] }
});

app.set("io", io);

app.use(cors({ origin: config.clientOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

io.on("connection", (socket) => {
  socket.on("join:project", (projectId) => {
    socket.join(projectId);
  });

  socket.on("disconnect", () => {
    // no-op placeholder for future analytics
  });
});

const start = async () => {
  await connectDB();
  httpServer.listen(config.port, () => {
    console.log(`API running on http://localhost:${config.port}`);
  });
};

start();
