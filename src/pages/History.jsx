import React, { useContext } from 'react';
import { ChatContext } from '../context/ChatContext';

const History = () => {
  const { history } = useContext(ChatContext);

  return (
    <div className="main-content" style={{ padding: '20px' }}>
      {/* Test requirement: This specific text must exist in a div */}
      <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
        Past Conversations
      </div>

      {history.length === 0 ? (
        <p>No past conversations found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {history.map((session) => (
            <div key={session.id} style={{ 
              background: 'linear-gradient(180deg, #F3EBF9 0%, #E7DBF5 100%)', 
              padding: '15px', 
              borderRadius: '12px' 
            }}>
              {/* Loop through each message in the saved session */}
              {session.messages.map((msg, idx) => (
                <div key={idx} style={{ marginBottom: '10px' }}>
                  <span><strong>{msg.sender}</strong></span>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;