import express from "express";
import protect from "../middleware/protect.js";
import { login, verify, register } from "../controllers/authController.js";
import { resetPassword } from "../controllers/authController.js";

const router = express.Router();   

router.post("/register", register); 
router.post("/login", login);
router.post("/reset-password", resetPassword);
router.get("/verify", protect, verify);


export default router;