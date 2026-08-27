import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  changePassword,
} from "../controller/userControllers.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.patch("/me", protect, updateProfile);
router.patch("/me/password", protect, changePassword);

export default router;
