const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  createDrawing,
  getDrawings,
  getDrawing,
  updateDrawing,
  deleteDrawing,
} = require("../controllers/drawingController");

router.use(protect); // every drawing route needs a valid token

router.route("/").post(createDrawing).get(getDrawings);
router.route("/:id").get(getDrawing).put(updateDrawing).delete(deleteDrawing);

module.exports = router;