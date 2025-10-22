import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import { uploadDocument, getDocuments,deleteDocument } from "../controllers/documentController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", protect, upload.single("file"), uploadDocument);
router.get("/", protect, getDocuments);
router.delete("/:id", protect, deleteDocument);


export default router;
