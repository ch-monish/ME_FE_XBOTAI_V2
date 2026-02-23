import React from 'react';
import ChatMessage from './ChatMessage';

const HistoryCard = ({ session }) => (
  <div className="history-card">
    <small>{session.date}</small>
    {session.messages.map((m, i) => (
      <ChatMessage key={i} msg={m} />
    ))}
    {session.rating && <div>Rating: {session.rating} Stars</div>}
  </div>
);

export default HistoryCard;