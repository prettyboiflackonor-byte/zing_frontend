import React from "react";
import './conversations.css';

const Conversations = ({ conversations, onSelectConversation }) => {
  return (
    <div className="conversation-list">
      <h2>Conversations</h2>
      {conversations.length === 0 ? (
        <p>No conversations yet.</p>
      ) : (
        conversations.map((conv, index) => (
          <div
            key={index}
            className="conversation-item"
            onClick={() => onSelectConversation(conv.conversationId)}
          >
            <h3>{conv.otherUserName}</h3>
            <p>{conv.latestMessage}</p>
            {/* Merk: ingen timestamp vises her */}
          </div>
        ))
      )}
    </div>
  );
};

export default Conversations;