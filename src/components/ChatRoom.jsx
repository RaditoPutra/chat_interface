import React from "react";
import MessageList from "./MessageList";

export default function ChatRoom({ data }) {
  const { room, comments } = data;

  // mapping role dari participants
  const getSenderInfo = (senderId) => {
    return room.participant.find((p) => p.id === senderId);
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <img
          src={room.image_url}
          alt={room.name}
          style={{ width: "40px", height: "40px", borderRadius: "50%" }}
        />
        <h2>{room.name}</h2>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {comments.map((msg) => {
          const sender = getSenderInfo(msg.sender);
          return (
            <div
              key={msg.id}
              className={`message ${
                sender?.role === 1
                  ? "agent"
                  : sender?.role === 2
                  ? "customer"
                  : "admin"
              }`}
            >
              {/* Nama pengirim */}
              <p className="sender-name">{sender?.name}</p>

              {/* Isi pesan */}
              {msg.type === "text" && <p>{msg.message}</p>}
              {msg.type === "image" && (
                <img
                  src={msg.url}
                  alt={msg.caption}
                  className="max-h-40 rounded-md"
                />
              )}
              {msg.type === "video" && (
                <video controls>
                  <source src={msg.url} type="video/mp4" />
                </video>
              )}
              {msg.type === "pdf" && (
                <a href={msg.url} target="_blank" rel="noreferrer">
                  📄 {msg.title || "Open PDF"}
                </a>
              )}
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="chat-input">
        <input type="text" placeholder="Ketik pesan..." />
      </div>
    </div>
  );
}
