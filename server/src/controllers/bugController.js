import mongoose from "mongoose";
import Bug from "../models/Bug.js";

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Open", "In Progress", "Resolved"];

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getAllBugs = async (req, res, next) => {
  try {
    const bugs = await Bug.find();
    res.status(200).json(bugs);
  } catch (err) {
    next(err);
  }
};

export const getBugStats = async (req, res, next) => {
  try {
    const total = await Bug.countDocuments();

    const statusAgg = await Bug.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    const priorityAgg = await Bug.aggregate([
      { $group: { _id: "$priority", count: { $sum: 1 } } }
    ]);

    const statusCounts = {};
    for (const item of statusAgg) {
      statusCounts[item._id] = item.count;
    }

    const priorityCounts = {};
    for (const item of priorityAgg) {
      priorityCounts[item._id] = item.count;
    }

    res.status(200).json({
      totalBugs: total,
      statusCounts,
      priorityCounts
    });
  } catch (err) {
    next(err);
  }
};

export const getBugById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      const err = new Error("Invalid bug ID");
      err.statusCode = 400;
      return next(err);
    }
    const bug = await Bug.findById(id);
    if (!bug) {
      const err = new Error("Bug not found");
      err.statusCode = 404;
      return next(err);
    }
    res.status(200).json(bug);
  } catch (err) {
    next(err);
  }
};

export const createBug = async (req, res, next) => {
  try {
    const { title, description, priority = "Medium", status = "Open" } = req.body || {};

    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ message: "Title is required" });
    }
    if (!description || typeof description !== "string" || description.trim() === "") {
      return res.status(400).json({ message: "Description is required" });
    }
    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: `Priority must be one of ${PRIORITIES.join(", ")}`
      });
    }
    if (!STATUSES.includes(status)) {
      return res.status(400).json({
        message: `Status must be one of ${STATUSES.join(", ")}`
      });
    }

    const bug = new Bug({ title, description, priority, status });
    const savedBug = await bug.save();
    res.status(201).json(savedBug);
  } catch (err) {
    next(err);
  }
};

export const updateBug = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      const err = new Error("Invalid bug ID");
      err.statusCode = 400;
      return next(err);
    }

    const updates = req.body || {};
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Request body must contain at least one field to update" });
    }

    if (updates.title !== undefined && (typeof updates.title !== "string" || updates.title.trim() === "")) {
      return res.status(400).json({ message: "Title cannot be empty" });
    }
    if (updates.description !== undefined && (typeof updates.description !== "string" || updates.description.trim() === "")) {
      return res.status(400).json({ message: "Description cannot be empty" });
    }
    if (updates.priority !== undefined && !PRIORITIES.includes(updates.priority)) {
      return res.status(400).json({
        message: `Priority must be one of ${PRIORITIES.join(", ")}`
      });
    }
    if (updates.status !== undefined && !STATUSES.includes(updates.status)) {
      return res.status(400).json({
        message: `Status must be one of ${STATUSES.join(", ")}`
      });
    }

    // Only pass allowed fields to Mongoose
    const allowedUpdates = {};
    for (const key of ["title", "description", "priority", "status"]) {
      if (updates[key] !== undefined) {
        allowedUpdates[key] = updates[key];
      }
    }

    const bug = await Bug.findByIdAndUpdate(
      id,
      { $set: allowedUpdates },
      { new: true, runValidators: true }
    );

    if (!bug) {
      const err = new Error("Bug not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json(bug);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    next(err);
  }
};

export const deleteBug = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      const err = new Error("Invalid bug ID");
      err.statusCode = 400;
      return next(err);
    }

    const bug = await Bug.findByIdAndDelete(id);
    if (!bug) {
      const err = new Error("Bug not found");
      err.statusCode = 404;
      return next(err);
    }

    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};