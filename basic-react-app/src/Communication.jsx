import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./Communication.css";

const socket = io("http://localhost:5000");

const Communication = () => {
  const [role, setRole] = useState("Teacher");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 Connected to server:", socket.id);
    });

    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("connect");
      socket.off("receiveMessage");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;

    const msgData = {
      text: message,
      sender: role,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("sendMessage", msgData);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h2>Live Communication</h2>

      <div className="role-select">
        <label htmlFor="role">Select Role: </label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>
      </div>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.sender === role ? "me" : "other"
            }`}
          >
            <p>
              <strong>{msg.sender}:</strong> {msg.text}
            </p>
            <span>{msg.time}</span>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={message}
          placeholder="Type your message..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default Communication;