import Message from "../models/Message.js";

// GET all messages
export const getMessages = async (req, res) => {
  try {
    // Fetch all messages, populate sender's name and email, sort by time
    const messages = await Message.find()
      .populate("sender", "name email")
      .sort({ time: 1 }); // oldest first
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST a new message
export const addMessage = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Message text required" });

    const message = await Message.create({
      sender: req.user._id,
      text,
      time: new Date(),
    });

    // Populate sender's name and email before sending response
    const populatedMessage = await message.populate("sender", "name email");
    res.status(201).json(populatedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
