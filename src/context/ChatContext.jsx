import React, { createContext, useState, useEffect } from 'react';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    // GET: Retrieve data immediately on load
    const saved = localStorage.getItem('chatHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const saveChat = (currentMessages) => {
    if (currentMessages.length === 0) return;

    const newSession = {
      id: Date.now(),
      messages: [...currentMessages], // Store the full array of "You" and "Soul AI"
      date: new Date().toLocaleDateString()
    };

    const updatedHistory = [newSession, ...history];
    
    // SET: Update state AND localStorage immediately for Cypress
    setHistory(updatedHistory);
    localStorage.setItem('chatHistory', JSON.stringify(updatedHistory));
  };

  return (
    <ChatContext.Provider value={{ history, saveChat }}>
      {children}
    </ChatContext.Provider>
  );
};