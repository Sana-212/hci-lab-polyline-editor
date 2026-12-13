const mongoose = require("mongoose");
const Drawing = require("../models/Drawing");

const MAX_POLYLINES = 100; // same limit as the editor
const STYLE_FIELDS = ["color", "thickness", "pointColor", "pointRadius"];

const isPoint = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y);

// Returns { value } if valid, otherwise { error }
const checkPoints = (points) => {
  if (!Array.isArray(points)) return { error: "Points must be an array of polylines" };
  if (points.length > MAX_POLYLINES) return { error: "Maximum 100 polylines allowed" };
  if (!points.every((line) => Array.isArray(line) && line.every(isPoint))) {
    return { error: "Each polyline must be an array of {x, y} numbers" };
  }
  // The editor can leave empty polylines after deleting all their points
  const value = points.filter((line) => line.length > 0);
  if (value.length === 0) return { error: "Drawing is empty" };
  return { value };
};

const isValidTitle = (title) => typeof title === "string" && title.trim().length > 0;

// Finds a drawing only if it belongs to the logged-in user
const findOwnDrawing = (req) => {
  if (!mongoose.isValidObjectId(req.params.id)) return null;
  return Drawing.findOne({ _id: req.params.id, userId: req.user.id });
};

const handleError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  console.error("Drawing error:", error.message);
  return res.status(500).json({ message: "Server error" });
};

// POST /api/drawings
const createDrawing = async (req, res) => {
  try {
    const body = req.body || {};
    if (!isValidTitle(body.title)) {
      return res.status(400).json({ message: "Title is required" });
    }
    const { value, error } = checkPoints(body.points);
    if (error) return res.status(400).json({ message: error });

    // userId comes from the token, never from the request body
    const data = { title: body.title, points: value, userId: req.user.id };
    STYLE_FIELDS.forEach((field) => {
      if (body[field] !== undefined) data[field] = body[field];
    });

    const drawing = await Drawing.create(data);
    return res.status(201).json({ message: "Drawing saved", drawing });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET /api/drawings
const getDrawings = async (req, res) => {
  try {
    const drawings = await Drawing.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    return res.status(200).json({ drawings });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET /api/drawings/:id
const getDrawing = async (req, res) => {
  try {
    const drawing = await findOwnDrawing(req);
    if (!drawing) return res.status(404).json({ message: "Drawing not found" });
    return res.status(200).json({ drawing });
  } catch (error) {
    return handleError(res, error);
  }
};

// PUT /api/drawings/:id
const updateDrawing = async (req, res) => {
  try {
    const body = req.body || {};
    const drawing = await findOwnDrawing(req);
    if (!drawing) return res.status(404).json({ message: "Drawing not found" });

    if (body.title !== undefined) {
      if (!isValidTitle(body.title)) {
        return res.status(400).json({ message: "Title cannot be empty" });
      }
      drawing.title = body.title;
    }
    if (body.points !== undefined) {
      const { value, error } = checkPoints(body.points);
      if (error) return res.status(400).json({ message: error });
      drawing.points = value;
    }
    STYLE_FIELDS.forEach((field) => {
      if (body[field] !== undefined) drawing[field] = body[field];
    });

    await drawing.save();
    return res.status(200).json({ message: "Drawing updated", drawing });
  } catch (error) {
    return handleError(res, error);
  }
};

// DELETE /api/drawings/:id
const deleteDrawing = async (req, res) => {
  try {
    const drawing = await findOwnDrawing(req);
    if (!drawing) return res.status(404).json({ message: "Drawing not found" });
    await drawing.deleteOne();
    return res.status(200).json({ message: "Drawing deleted" });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  createDrawing,
  getDrawings,
  getDrawing,
  updateDrawing,
  deleteDrawing,
};