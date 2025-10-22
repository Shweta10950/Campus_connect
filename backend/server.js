import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import { createServer } from "http";
import { Server } from "socket.io";
import Message from "./models/Message.js"; // import the Message model

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files from 'uploads' folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/chat", chatRoutes);

// Socket.io setup for real-time chat
const io = new Server(httpServer, { cors: { origin: "*" } });

io.on("connection", async (socket) => {
  console.log("New client connected:", socket.id);

  // Send chat history to the newly connected client
  try {
    const messages = await Message.find().sort({ time: 1 }); // oldest first

    // Format messages to ensure valid ISO strings for frontend
    const formattedMessages = messages.map(msg => ({
      sender: msg.sender,
      text: msg.text,
      time: msg.time.toISOString(),
    }));

    socket.emit("chatHistory", formattedMessages);
  } catch (err) {
    console.error("Error fetching chat history:", err);
  }

  // Listen for new messages
  socket.on("sendMessage", async (data) => {
    try {
      const message = new Message({
        sender: data.sender,
        text: data.text,
        time: new Date(),
      });
      await message.save();

      // Broadcast saved message to all connected clients
      io.emit("receiveMessage", {
        sender: message.sender,
        text: message.text,
        time: message.time.toISOString(), // always ISO
      });
    } catch (err) {
      console.error("Error saving message:", err);
    }
  });

  socket.on("disconnect", () => console.log("Client disconnected"));
});


// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
