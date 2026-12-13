const mongoose = require("mongoose");

const pointSchema = new mongoose.Schema(
  {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
  },
  { _id: false }
);

const hexColor = /^#[0-9a-fA-F]{6}$/;

const drawingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    // A list of polylines, each a list of points: [[{x,y},{x,y}], [{x,y}]]
    points: {
      type: [[pointSchema]],
      required: true,
    },
    color: { type: String, default: "#333333", match: [hexColor, "Invalid color"] },
    thickness: { type: Number, default: 2, min: 1, max: 10 },
    pointColor: { type: String, default: "#000000", match: [hexColor, "Invalid point color"] },
    pointRadius: { type: Number, default: 4, min: 2, max: 12 },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Drawing", drawingSchema);