import { useState, useEffect } from "react";

const LOCAL_KEY = "chat_history";

const useChatWithBot = () => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    return saved ? JSON.parse(saved) : [{ from: "bot", text: "Hello! How can I help you today?" }];
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (text) => {
    if (text.trim()) {
      const userMessage = { from: "me", text };
      setMessages((prev) => [...prev, userMessage]);

      setTimeout(() => {
        const botReply = { from: "bot", text: generateBotReply(text) };
        setMessages((prev) => [...prev, botReply]);
      }, 1500);
    }
  };

  const generateBotReply = (userText) => {
    const lower = userText.toLowerCase();
    if (lower.includes("hello") || lower.includes("hi")) return "Hi there!";
    if (lower.includes("job")) return "You can view jobs on the Jobs page.";
    if (lower.includes("thanks")) return "You're welcome!";
    if(lower.includes("react")) return "javascript library for building user interfaces.";
    if (lower.includes("help")) return "Sure! What do you need help with?";
    return "I'm just a demo bot, but I heard you! 👋";
  };

  return { messages, sendMessage };
};

export default useChatWithBot;
