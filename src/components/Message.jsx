import React from "react";

export default function Message({ msg }) {
  const isAgent = msg.role === 1;
  const isCustomer = msg.role === 2;
  const isAdmin = msg.role === 0;

  const bubbleClass = `
    p-3 rounded-xl max-w-[70%] shadow 
    ${isCustomer ? "bg-blue-500 text-white self-start" : ""}
    ${isAgent ? "bg-green-500 text-white self-end" : ""}
    ${isAdmin ? "bg-gray-400 text-white self-start" : ""}
  `;

  return (
    <div className={`flex flex-col ${isAgent ? "items-end" : "items-start"}`}>
      {isAdmin && <span className="text-xs text-gray-600 mb-1 italic">👑 Admin</span>}

      {msg.type === "text" && <div className={bubbleClass}>{msg.message}</div>}

      {msg.type === "image" && (
        <div className={bubbleClass}>
          <img
            src={msg.url}
            alt={msg.caption}
            className="rounded-md max-h-40"
          />
          {msg.caption && <p className="text-xs mt-1">{msg.caption}</p>}
        </div>
      )}

      {msg.type === "video" && (
        <div className={bubbleClass}>
          <video controls className="rounded-md max-h-40">
            <source src={msg.url} type="video/mp4" />
          </video>
        </div>
      )}

      {msg.type === "pdf" && (
        <div className={bubbleClass}>
          <a href={msg.url} target="_blank" rel="noopener noreferrer">
            📄 {msg.title || "Open PDF"}
          </a>
        </div>
      )}
    </div>
  );
}
