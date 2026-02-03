import express from "express";
import { Assignment } from "../models/Assignment.js";
import { verifyUser } from "./auth.js"; // <-- we will export this below

const router = express.Router();

/**
 * GET /assignments
 * Returns assignments for logged-in user only
 */
router.get("/", verifyUser, async (req, res) => {
  try {
    const items = await Assignment.find({ ownerUsername: req.username }).sort({
      dueDate: 1,
    });
    res.json({ ok: true, items });
  } catch (err) {
    console.log(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

/**
 * POST /assignments
 * Creates assignment for logged-in user only
 */
router.post("/", verifyUser, async (req, res) => {
  try {
    const { course, title, dueDate, estHours, difficulty, status } = req.body;

    if (!course || !title || !dueDate || estHours === undefined || !difficulty) {
      return res.status(400).json({ ok: false, message: "Missing fields" });
    }

    const item = await Assignment.create({
      ownerUsername: req.username,
      course,
      title,
      dueDate,
      estHours,
      difficulty,
      status: status || "not_started",
    });

    res.status(201).json({ ok: true, item });
  } catch (err) {
    console.log(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

/**
 * PATCH /assignments/:id
 * Updates assignment if it belongs to logged-in user
 */
router.patch("/:id", verifyUser, async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Assignment.findOneAndUpdate(
      { _id: id, ownerUsername: req.username },
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }

    res.json({ ok: true, item: updated });
  } catch (err) {
    console.log(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

/**
 * DELETE /assignments/:id
 * Deletes assignment if it belongs to logged-in user
 */
router.delete("/:id", verifyUser, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Assignment.findOneAndDelete({
      _id: id,
      ownerUsername: req.username,
    });

    if (!deleted) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }

    res.json({ ok: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

export { router as AssignmentRouter };
