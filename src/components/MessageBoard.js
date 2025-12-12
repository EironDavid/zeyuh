import React, { useState, useEffect } from 'react';
import './MessageBoard.css';

const MessageBoard = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('messages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  const handleAddMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        text: newMessage,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleDeleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  return (
    <section className="message-board-section" id="messages">
      <div className="message-board-container">
        <h2 className="section-title">Message Board</h2>
        <p className="section-subtitle">Leave notes and messages here</p>
        
        <form onSubmit={handleAddMessage} className="message-form">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Write a message..."
            className="message-input"
            rows="4"
          />
          <button type="submit" className="message-submit-btn">
            Add Message 💌
          </button>
        </form>

        <div className="messages-container">
          {messages.length > 0 ? (
            messages.map((message) => (
              <div key={message.id} className="message-card">
                <div className="message-header">
                  <span className="message-date">{message.date} at {message.time}</span>
                  <button
                    onClick={() => handleDeleteMessage(message.id)}
                    className="delete-btn"
                    aria-label="Delete message"
                  >
                    ×
                  </button>
                </div>
                <p className="message-text">{message.text}</p>
              </div>
            ))
          ) : (
            <div className="no-messages">
              <p>No messages yet. Write your first note! 💝</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MessageBoard;

