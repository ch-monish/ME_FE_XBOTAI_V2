import React, { useState, useContext } from 'react';
import { ChatContext } from '../context/ChatContext';
import chatData from '../data/sampleData.json';

const Home = () => {
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([]);
  
  // Connect to the global save logic
  const { saveChat } = useContext(ChatContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // 1. Create the User's Message object
    const userMsg = { sender: 'You', text: input };
    
    // 2. Search for the query in your static JSON data
    const foundResponse = chatData.find(
      (item) => item.question.toLowerCase() === input.toLowerCase()
    );
    
    // 3. Create the AI Response (using the specific 'Soul AI' name for tests)
    const botMsg = {
      sender: 'Soul AI',
      text: foundResponse 
        ? foundResponse.response 
        : "Sorry, Did not understand your query!"
    };

    // 4. Update the current chat list
    setChat((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSave = () => {
    if (chat.length > 0) {
      // This is the critical line that saves to localStorage via Context
      saveChat(chat);
      setChat([]); // Clear screen after saving to reset for a new chat
    }
  };

  return (
    <div className="main-content">
      <header style={{ padding: '1rem' }}>
        <h1>Bot AI</h1>
      </header>

      {/* Main Chat Window */}
      <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1rem', minHeight: '60vh' }}>
        {chat.map((msg, i) => (
          <div key={i} style={{ marginBottom: '15px' }}>
            {/* The span and p tags are strictly required by the Cypress test selectors */}
            <span><strong>{msg.sender}</strong></span>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

      {/* Control Form */}
      <form onSubmit={handleSubmit} style={{ padding: '1rem', display: 'flex', gap: '10px' }}>
        <input 
          placeholder="Message Bot AI..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flexGrow: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        
        {/* 'Ask' button triggers the form submission */}
        <button type="submit">Ask</button>
        
        {/* 'Save' button is clicked by Cypress and triggers persistence */}
        <button type="button" onClick={handleSave}>
          Save
        </button>
      </form>
    </div>
  );
};

export default Home;