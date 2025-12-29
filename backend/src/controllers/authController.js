import jwt from "jsonwebtoken";
import httpStatus from "http-status";
import { User } from "../models/User.js";
import { config } from "../config/env.js";

const generateToken = (user) =>
  jwt.sign({ id: user._id, email: user.email }, config.jwtSecret, {
    expiresIn: "7d"
  });

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(httpStatus.BAD_REQUEST)
        .json({ message: "Name, email, and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res
        .status(httpStatus.CONFLICT)
        .json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user);
    return res
      .status(httpStatus.CREATED)
      .json({ token, user: { id: user._id, name: user.name, email } });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ message: "Registration failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "Invalid credentials" });
    }
    const match = await user.comparePassword(password);
    if (!match) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "Invalid credentials" });
    }
    const token = generateToken(user);
    return res.json({ token, user: { id: user._id, name: user.name, email } });
  } catch (err) {
    return res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ message: "Login failed" });
  }
};

export const me = async (req, res) => {
  return res.json({ user: req.user });
};
