import React from "react";
import Message from "./Message";

export default function MessageList({ comments }) {
  return (
    <div className="flex flex-col gap-3">
      {comments.map((msg) => (
        <Message key={msg.id} msg={msg} />
      ))}
    </div>
  );
}
