import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bot, Send, X, MessageSquare, Loader2, Smile } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import api from '../api/axios';
import './ChatbotWidget.css';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', content: "Hello! I'm the AI Admission Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const location = useLocation();

  const onEmojiClick = (emojiObject) => {
    setInputValue(prevInput => prevInput + emojiObject.emoji);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { role: 'user', content: inputValue.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowEmojiPicker(false);
    setIsLoading(true);

    try {
      const response = await api.post('/chat', {
        message: userMessage.content,
        history: messages // send previous context
      });
      
      const botMessage = { role: 'model', content: response.data.reply };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage = { 
        role: 'model', 
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact the admission office." 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (
    location.pathname.startsWith('/admin') || 
    location.pathname.startsWith('/staff') || 
    location.pathname.startsWith('/student')
  ) {
    return null;
  }

  return (
    <div className="chatbot-widget-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={24} />
              </div>
              <div>
                <h3>Admission Assistant</h3>
                <p>Online | Ready to help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chatbot-close-btn">
              <X size={20} />
            </button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="chat-loading">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area" style={{ position: 'relative' }}>
            {showEmojiPicker && (
              <div className="emoji-picker-wrapper">
                <EmojiPicker onEmojiClick={onEmojiClick} width={320} height={400} />
              </div>
            )}
            <form onSubmit={handleSubmit} className="chatbot-input-form">
              <button 
                type="button" 
                className="emoji-toggle-btn"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              >
                <Smile size={24} />
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
              />
              <button 
                type="submit" 
                className="chatbot-send-btn"
                disabled={!inputValue.trim() || isLoading}
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={18} className="ml-1" />}
              </button>
            </form>
          </div>
        </div>
      )}

      {!isOpen && (
        <button 
          className="chatbot-toggle-button" 
          onClick={() => setIsOpen(true)}
          aria-label="Open Chatbot"
        >
          <MessageSquare size={28} />
        </button>
      )}
    </div>
  );
};

export default ChatbotWidget;
