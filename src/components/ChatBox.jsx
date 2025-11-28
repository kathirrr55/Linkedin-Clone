import React, { useState, useRef, useEffect } from "react";
import useChatWithBot from "./useChatWithBot"; // Custom hook
import MessageBubble from "./MessageBubble";

const ChatBox = () => {
  const { messages, sendMessage } = useChatWithBot();
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return; // prevent empty messages
    sendMessage(input);
    setInput("");
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto focus input on load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="max-w-2xl mx-auto h-[80vh] flex flex-col bg-white shadow rounded-lg">
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} />
        ))}
        <div ref={endRef} />
      </div>

      {/* Input box */}
      <form onSubmit={handleSubmit} className="flex p-4 gap-2 border-t">
        <input
          ref={inputRef}
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className={`px-4 py-2 rounded-lg ${
            input.trim()
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
