import React from 'react';

const suggestions = [
  { title: "Hi, what is the weather", desc: "Get immediate AI generated response" },
  { title: "Hi, what is my location", desc: "Get immediate AI generated response" },
  { title: "Hi, what is the temperature", desc: "Get immediate AI generated response" },
  { title: "Hi, how are you", desc: "Get immediate AI generated response" }
];

const InitialCards = ({ onSelect }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', padding: '20px' }}>
    {suggestions.map((s, i) => (
      <div 
        key={i} 
        onClick={() => onSelect(s.title)}
        style={{ padding: '15px', background: '#fff', borderRadius: '8px', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}
      >
        <h4 style={{ margin: '0 0 5px 0' }}>{s.title}</h4>
        <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{s.desc}</p>
      </div>
    ))}
  </div>
);

export default InitialCards;