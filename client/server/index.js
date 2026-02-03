import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import "./db.js";

import { AdminRouter } from "./routes/auth.js";
import { studentRouter } from "./routes/student.js";
import { bookRouter } from "./routes/book.js";
import { AssignmentRouter } from "./routes/assignments.js";

import { Book } from "./models/Book.js";
import { Student } from "./models/Student.js";
import { Admin } from "./models/Admin.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

// ✅ MUST be before routes so req.cookies works
app.use(cookieParser());

// ✅ Routes
app.use("/auth", AdminRouter);
app.use("/assignments", AssignmentRouter);
app.use("/student", studentRouter);
app.use("/book", bookRouter);

// ✅ Dashboard summary
app.get("/dashboard", async (req, res) => {
  try {
    const student = await Student.countDocuments();
    const admin = await Admin.countDocuments();
    const book = await Book.countDocuments();
    return res.json({ ok: true, student, book, admin });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ ok: false, message: "Server error" });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Server is Running on port", process.env.PORT);
});
