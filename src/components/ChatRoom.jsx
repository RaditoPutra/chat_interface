import React from "react";

export default function ChatRoom({ data }) {
  const room = data.room;
  const comments = data.comments;

  const getSenderInfo = (senderId) => {
    return room.participant.find((p) => p.id === senderId);
  };

  return (
    <div className="chat-container">
      <div
        className="chat-header"
        style={{ flexDirection: "column", alignItems: "flex-start" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            width: "100%",
          }}
        >
          <img
            src={room.image_url}
            alt={room.name}
            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
          />
          <h2>{room.name}</h2>
        </div>

        <div style={{ fontSize: "13px", color: "#666", marginTop: "4px" }}>
          {room.participant && room.participant.length > 0 ? (
            room.participant.map((p, idx) => (
              <span key={p.id}>
                {p.name}
                {p.role === 0 && " (Admin)"}{" "}
                {idx < room.participant.length - 1 ? ", " : ""}
              </span>
            ))
          ) : (
            <span>Tidak ada partisipan</span>
          )}
        </div>
      </div>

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
              <p className="sender-name">
                {sender?.name}{" "}
                {sender?.role === 0 && (
                  <span
                    style={{
                      fontSize: "10px",
                      background: "#ddd",
                      color: "#333",
                      padding: "2px 5px",
                      borderRadius: "4px",
                      marginLeft: "4px",
                    }}
                  >
                    ADMIN
                  </span>
                )}
              </p>

              {msg.type === "text" && <p>{msg.message}</p>}

              {msg.type === "image" && (
                <img
                  src={msg.url}
                  alt={msg.caption}
                  className="max-h-40 rounded-md"
                />
              )}

              {msg.type === "video" && (
                <video
                  controls
                  style={{ maxWidth: "250px", borderRadius: "8px" }}
                >
                  <source src={msg.url} type="video/mp4" />
                </video>
              )}

              {msg.type === "pdf" && (
                <a
                  href={msg.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "block", marginTop: "4px" }}
                >
                  📄 {msg.title || "Open PDF"}
                </a>
              )}
            </div>
          );
        })}
      </div>

      <div className="chat-input">
        <input type="text" placeholder="Ketik pesan..." />
      </div>
    </div>
  );
}
