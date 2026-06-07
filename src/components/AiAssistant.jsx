import React, { useState } from 'react';
import './AiAssistant.css'; // Importing separate CSS file

function AiAssistant({ medicines }) {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI assistant. Ask me anything about our stock.' }
  ]);
  const [input, setInput] = useState('');

  const generateAIResponse = (text) => {
    const query = text.toLowerCase();
    if (query.includes('stock') || query.includes('available')) {
      const stockList = medicines.map(m => `${m.name} (${m.quantity} left)`).join(', ');
      return `Current inventory levels: ${stockList || 'No inventory registered.'}.`;
    }
    if (query.includes('price') || query.includes('cost')) {
      const priceList = medicines.map(m => `${m.name}: $${m.price}`).join(', ');
      return `Our current item prices: ${priceList || 'No item base listings yet.'}.`;
    }
    return "I can read your system inventory data in real-time. Try asking me about 'stock' availability or product 'price' status!";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    const aiMessage = { sender: 'ai', text: generateAIResponse(input) };

    setMessages([...messages, userMessage, aiMessage]);
    setInput('');
  };

  return (
    <aside className="ai-sidebar">
      <h2 className="ai-title">🤖 Shop AI Assistant</h2>
      
      <div className="chat-timeline">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`chat-message ${msg.sender === 'user' ? 'user-msg' : 'ai-msg'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="chat-form">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about 'stock' or 'price'..." className="chat-input" />
        <button type="submit" className="chat-send-btn">Send</button>
      </form>
    </aside>
  );
}

export default AiAssistant;