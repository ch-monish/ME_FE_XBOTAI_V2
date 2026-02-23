import React, { useState } from 'react';

const FeedbackModal = ({ isOpen, onClose, onSave }) => {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', width: '300px' }}>
        <h3>Rate this Chat</h3>
        <div style={{ display: 'flex', gap: '5px', marginBottom: '10px' }}>
          {[1,2,3,4,5].map(star => (
            <span key={star} onClick={() => setRating(star)} style={{ cursor: 'pointer', fontSize: '24px' }}>
              {rating >= star ? '★' : '☆'}
            </span>
          ))}
        </div>
        <textarea 
          placeholder="Subjective feedback..." 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          style={{ width: '100%', height: '60px', marginBottom: '10px' }}
        />
        <button onClick={() => { onSave(rating, text); onClose(); }}>Submit</button>
      </div>
    </div>
  );
};

export default FeedbackModal;