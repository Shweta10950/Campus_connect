import Document from "../models/Document.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Upload a new document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { title } = req.body;
    const document = new Document({
      user: req.user._id,
      title,
      filePath: req.file.path, // multer saves the file path
    });

    await document.save();
    res.status(201).json({ document });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all documents
export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find().populate("user", "name email");
    res.json(documents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a document
export const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    // Delete the file from the uploads folder
    const fileFullPath = path.join(__dirname, "..", doc.filePath);
    fs.unlink(fileFullPath, (err) => {
      if (err) console.error("File deletion error:", err);
    });

    // Delete from database
    await doc.remove();
    res.json({ message: "Document deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
