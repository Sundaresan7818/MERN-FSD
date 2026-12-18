import express from "express";
import { register, login, logout, me } from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const r = express.Router();

r.post("/register", register);
r.post("/login", login);
r.post("/logout", logout);
r.get("/me", protect, me);

export default r;