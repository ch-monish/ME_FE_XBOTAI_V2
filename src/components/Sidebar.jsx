import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{ width: '250px', background: '#fff', padding: '1rem', borderRight: '1px solid #ddd' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{ background: '#D7C7F4', padding: '10px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center', color: '#000' }}>
          New Chat ✏️
        </div>
      </Link>
      
      <Link to="/history" style={{ textDecoration: 'none', color: '#333' }}>
        <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D7C7F4', textAlign: 'center' }}>
          Past Conversations
        </div>
      </Link>
    </aside>
  );
};

export default Sidebar;