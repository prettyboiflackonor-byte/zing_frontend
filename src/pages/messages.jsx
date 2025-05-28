import React, { useState, useEffect } from "react";
import axios from "axios";
import './messages.css';
import './conversations.css';

const Messages = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 👤 Hent innlogget bruker én gang øverst
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

  useEffect(() => {
    const fetchConversations = async () => {

      console.log("Bruker-ID sendt til backend:", loggedInUser?.id);
      try {
        const response = await axios.get('http://localhost:8080/api/conversations', {
          params: { userId: loggedInUser?.id }
        });
        setConversations(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch conversations");
        setLoading(false);
      }
    };
    fetchConversations();
  }, [loggedInUser?.id]);

  useEffect(() => {
    if (!selectedConversationId) return;

    const fetchMessages = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/conversations/${selectedConversationId}`
        );
        setMessages(response.data);
      } catch (err) {
        setError("Failed to fetch messages");
      }
    };
    fetchMessages();
  }, [selectedConversationId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      await axios.post("http://localhost:8080/api/messages", {
        conversationId: selectedConversationId,
        content: newMessage,
        senderUserId: loggedInUser?.id,
        receiverUserId: selectedConversation.otherUserId
      });

      setNewMessage("");

      const response = await axios.get(
        `http://localhost:8080/api/conversations/${selectedConversationId}`
      );
      setMessages(response.data);
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div id="messages">
      {!selectedConversationId ? (
        <div className="conversation-list">
          <h2>Conversations</h2>
          {conversations.map((conv, index) => (
            <div
              key={index}
              className={`conversation-item ${conv.conversationId === selectedConversationId ? 'selected' : ''}`}
              onClick={() => {
                setSelectedConversationId(conv.conversationId);
                setSelectedConversation(conv);
              }}
            >
              <h3>{conv.otherUserName}</h3>
              <p>{conv.latestMessage}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="conversation-messages">
          <button
            className="back-button"
            onClick={() => {
              setSelectedConversationId(null);
              setSelectedConversation(null);
            }}
          >
            ← Tilbake
          </button>

          <h2>{selectedConversation?.otherUserName}</h2>

          <div className="message-scroll">
            {messages.map((msg, index) => (
              <div key={index} className="message-item">
                <div className="avatar-circle">
                  {msg.sender?.firstName?.charAt(0)}
                </div>
                <div className="message-content">
                  <h3>
                    {msg.sender
                      ? `${msg.sender.firstName} ${msg.sender.lastName}`
                      : "Unknown"}
                  </h3>
                  <p>{msg.content}</p>
                  <small>
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </small>
                </div>
              </div>
            ))}
          </div>

          <div className="message-input-container">
            <input
              type="text"
              placeholder="Skriv en melding..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;