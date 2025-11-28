import React from "react";
import useAvatar from "../hooks/useAvatar";

const MessageBubble = ({ message }) => {
  const isMe = message.from === "me";
  const { getAvatar } = useAvatar();

  return (
    <div className={`flex items-start mb-3 ${isMe ? "justify-end" : "justify-start"}`}>
      {!isMe && (
        <img
          src={getAvatar(message.from)}
          alt="avatar"
          className="w-8 h-8 rounded-full mr-2"
        />
      )}
      <div
        className={`px-4 py-2 rounded-xl max-w-xs ${
          isMe ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        {message.text}
      </div>
      {isMe && (
        <img
          src={getAvatar(message.from)}
          alt="avatar"
          className="w-8 h-8 rounded-full ml-2"
        />
      )}
    </div>
  );
};

export default MessageBubble;
