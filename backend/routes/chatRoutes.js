import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getMessages, addMessage } from "../controllers/chatController.js";

const router = express.Router();

router.get("/", protect, getMessages);
router.post("/", protect, addMessage); // optional if you want REST API for messages

export default router;
