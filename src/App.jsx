import React from "react";
import ChatRoom from "./components/ChatRoom";
import chatData from "./data/chatData.json";
import "./App.css";

export default function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <ChatRoom data={chatData.results[0]} />
    </div>
  );
}
