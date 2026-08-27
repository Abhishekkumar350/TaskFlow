import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../controller/noteController.js";

const router = express.Router();

router.get("/", protect, getNotes);
router.post("/", protect, createNote);
router.patch("/:id", protect, updateNote);
router.delete("/:id", protect, deleteNote);

export default router;
