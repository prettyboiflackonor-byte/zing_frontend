import React, { useState } from "react";
import './messages.css';

// Generating random names and messages
const generateRandomMessages = () => {
  const names = ["John Doe", "Jane Smith", "Paul Brown", "Emily White", "Chris Green", "Megan Lee", "Tom Harris", "Sarah King", "Mike Johnson", "Linda Davis"];
  const messages = [
    "Hey, how are you?", "Let's catch up soon!", "I have some updates for you.", "Are you free this weekend?", "Just checking in!",
    "Got some exciting news!", "How’s everything going?", "We need to talk soon.", "Hope you're doing well!", "Long time no see!",
    "Can we meet tomorrow?", "Any plans for the weekend?", "Let's grab a coffee soon.", "Miss our chats!", "What’s new with you?",
    "I’m in the city today, let’s hang out!", "Any thoughts on the project?", "Let me know when you’re free.", "Can you call me later?", "Check your email when you can!"
  ];
  const randomMessages = [];

  for (let i = 0; i < 20; i++) {
    const sender = names[Math.floor(Math.random() * names.length)];
    const message = messages[Math.floor(Math.random() * messages.length)];
    const time = `${Math.floor(Math.random() * 4) + 1} hours ago`; // Random time between 1 and 4 hours ago
    randomMessages.push({ sender, message, time });
  }

  return randomMessages;
};

const Messages = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const messages = generateRandomMessages();

  const filteredMessages = messages.filter((msg) =>
    msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="messages-page">
      <div className="messages-header">
        <input
          type="text"
          placeholder="Search messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
      </div>
      <div className="message-list">
        {filteredMessages.map((msg, index) => (
          <div key={index} className="message-item">
            <div className="message-content">
              <h3>{msg.sender}</h3>
              <p>{msg.message}</p>
              <small>{msg.time}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;