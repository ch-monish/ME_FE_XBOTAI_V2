import React, { useState } from 'react';

const ChatMessage = ({ msg }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isBot = msg.sender === 'Soul AI';

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ padding: '15px', background: isBot ? '#F3EBF9' : '#fff', borderRadius: '15px', marginBottom: '15px', position: 'relative' }}
    >
      <span><strong>{msg.sender}</strong></span>
      <p>{msg.text}</p>
      {isBot && isHovered && (
        <div style={{ position: 'absolute', bottom: '5px', right: '10px', display: 'flex', gap: '5px' }}>
          <button style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>👍</button>
          <button style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>👎</button>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;