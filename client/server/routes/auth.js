import express from "express";
import { Admin } from "../models/Admin.js";
import { Student } from "../models/Student.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (role === "admin") {
      const admin = await Admin.findOne({ username });
      if (!admin) {
        return res.json({ message: "admin not registered" });
      }

      const validPassword = await bcrypt.compare(password, admin.password);
      if (!validPassword) {
        return res.json({ message: "wrong password" });
      }

      const token = jwt.sign(
        { username: admin.username, role: "admin" },
        process.env.Admin_Key
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.json({ login: true, role: "admin" });
    }

    if (role === "student") {
      const student = await Student.findOne({ username });
      if (!student) {
        return res.json({ message: "student not registered" });
      }

      const validPassword = await bcrypt.compare(password, student.password);
      if (!validPassword) {
        return res.json({ message: "wrong password" });
      }

      const token = jwt.sign(
        { username: student.username, role: "student" },
        process.env.Student_Key
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.json({ login: true, role: "student" });
    }

    return res.status(400).json({ message: "Invalid role" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔐 Admin-only
const verifyAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.json({ message: "Invalid Admin" });

  jwt.verify(token, process.env.Admin_Key, (err, decoded) => {
    if (err) return res.json({ message: "Invalid token" });

    req.username = decoded.username;
    req.role = decoded.role;
    next();
  });
};

// 🔐 Admin OR Student
const verifyUser = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.json({ message: "Invalid User" });

  jwt.verify(token, process.env.Admin_Key, (err, decoded) => {
    if (!err) {
      req.username = decoded.username;
      req.role = decoded.role;
      return next();
    }

    jwt.verify(token, process.env.Student_Key, (err2, decoded2) => {
      if (err2) return res.json({ message: "Invalid token" });

      req.username = decoded2.username;
      req.role = decoded2.role;
      next();
    });
  });
};

router.get("/verify", verifyUser, (req, res) => {
  res.json({ login: true, role: req.role });
});

router.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.json({ logout: true });
});

export { router as AdminRouter, verifyAdmin, verifyUser };
``
