import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },   // user name
  text: { type: String, required: true },     // message content
  time: { type: Date, default: Date.now }     // timestamp
});

const Message = mongoose.model("Message", messageSchema);

export default Message;
