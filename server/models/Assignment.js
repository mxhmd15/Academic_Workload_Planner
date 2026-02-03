import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema(
  {
    ownerUsername: { type: String, required: true, index: true }, // from JWT
    course: { type: String, required: true, trim: true },         // e.g. CPS710
    title: { type: String, required: true, trim: true },          // e.g. Lab 2
    dueDate: { type: Date, required: true },

    estHours: { type: Number, required: true, min: 0, max: 200 },
    difficulty: { type: Number, required: true, min: 1, max: 5 },

    status: {
      type: String,
      enum: ["not_started", "in_progress", "done"],
      default: "not_started",
    },
  },
  { timestamps: true }
);

export const Assignment = mongoose.model("Assignment", AssignmentSchema);
