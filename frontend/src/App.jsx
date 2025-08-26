import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your friendly chatbot. Send a number from 1 to 5!", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const handleSend = async () => {
    if (input.trim()) {
      // Add user message to chat
      const userMessage = { text: input, sender: 'user' };
      setMessages([...messages, userMessage]);
      
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ number: input }),
        });
        
        const data = await response.json();
        // Add bot response to chat
        setMessages(prev => [...prev, { text: data.message, sender: 'bot' }]);
      } catch (error) {
        setMessages(prev => [...prev, { text: 'Error: Could not connect to server', sender: 'bot' }]);
      }
      
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      handleSend();
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);





  
  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5v-4a2 2 0 012-2h10a2 2 0 012 2v4h-4m-2 4h.01M12 20h.01" />
        </svg>
        <h2 className="text-lg font-semibold">Chatbot</h2>
      </div>
      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="chatbot-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a number (1-5)..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;