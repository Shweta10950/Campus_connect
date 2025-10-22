import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000"); // backend URL

const Chat = () => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  // 1️⃣ Fetch old messages from backend
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/chat", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const msgs = res.data.map((msg) => ({
          sender: msg.sender.name || msg.sender,
          text: msg.text || msg.content,
          time: msg.time,
        }));

        setMessages(msgs);
      } catch (err) {
        console.error("Failed to fetch messages", err);
      }
    };

    fetchMessages();
  }, []);

  // 2️⃣ Listen for incoming socket messages
  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = async () => {
    if (!newMsg.trim()) return;

    const messageData = {
      sender: user.name,
      text: newMsg,
      time: new Date(),
    };

    // Emit to socket
    socket.emit("sendMessage", messageData);

    // Save to backend
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/chat",
        { content: newMsg },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error("Failed to save message:", err);
    }

    setNewMsg("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 border rounded mb-2 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className="mb-2">
            <span className="font-bold">{msg.sender}</span>: {msg.text}{" "}
            <span className="text-xs text-gray-400">
              {new Date(msg.time).toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>

      <div className="flex">
        <input
          type="text"
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          className="flex-1 p-2 border rounded-l"
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-500 text-white rounded-r hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
