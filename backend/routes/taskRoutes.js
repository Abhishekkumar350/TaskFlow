import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../controller/taskController.js";

const router = express.Router();

router.get("/", protect, getTasks);
router.post("/", protect, createTask);
router.delete("/:id", protect, deleteTask);
router.patch("/:id", protect, updateTask);

export default router;
