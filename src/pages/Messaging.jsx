import React from "react";
import ChatBox from "../components/ChatBox";

const Messaging = () => {
  return (
    <div className="w-screen bg-gray-200 py-6 px-4">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-700">
        Messaging
      </h2>
      <ChatBox />
    </div>
  );
};

export default Messaging;
