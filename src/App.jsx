import React, { useState } from 'react';
import './App.css';
import { getGeminiResponse } from './Api'; // ✅ now used

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  const sendMessage = async () => {
    if (!text.trim()) return;

    const userMessage = { sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setText('');

    // ✅ Use the imported function instead of fetch
    const botReply = await getGeminiResponse(text);

    setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
  };

  return (
    <div className="app">
      <h1>🤖 <span style={{color:'red'}}>AI</span> Chatbot</h1>
      <div className="chat-window">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            <div className="bubble">{msg.text}</div>
          </div>
        ))}
      </div>
       {/* Input + Arrow Button */}
      <div className="input-box">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Ask me anything..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage(); // 👈 call sendMessage on Enter
            }
          }}
        />
        {/* ⬆️ Up Arrow instead of Send button */}
        <button onClick={sendMessage} className="send-btn">↑</button>
      </div>
    </div>
  );
}

export default App;
