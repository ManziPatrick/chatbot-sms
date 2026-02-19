import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, HeartPulse, Smartphone } from 'lucide-react';
import './index.css';

const API_BASE = 'http://localhost:5000/api';

function App() {
    const [messages, setMessages] = useState([
        { text: "Hello! I am Mahama Healthcare Assistant. How can I help you today?", isBot: true }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = input;
        setInput('');
        setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
        setLoading(true);

        try {
            const response = await axios.post(`${API_BASE}/chat`, 
                { message: userMessage });
            setMessages(prev => [...prev, 
                { text: response.data.reply, isBot: true }]);
        } catch (error) {
            setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting. Please check the backend.", isBot: true }]);
        } finally {
            setLoading(false);
        }
    };

    const sendSmsNotification = async () => {
        const number = prompt("Enter phone number (e.g., +250...)");
        if (!number) return;

        try {
            await axios.post(`${API_BASE}/send-sms`, {
                number,
                message: "This is a notification from Mahama Healthcare. Your query has been logged."
            });
            alert("SMS sent successfully!");
        } catch (error) {
            alert("Failed to send SMS. Check your Pindo token and number.");
        }
    };

    return (
        <div className="chat-container">
            <header className="chat-header">
                <HeartPulse color="#0d9488" size={32} />
                <h1>Mahama Healthcare</h1>
            </header>

            <div className="messages-area">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.isBot ? 'bot-message' : 'user-message'}`}>
                        {msg.text}
                    </div>
                ))}
                {loading && <div className="message bot-message">Typing...</div>}
                <div ref={messagesEndRef} />
            </div>

            <div className="sms-section">
                <span>Need a summary via SMS?</span>
                <button onClick={sendSmsNotification}>
                    <Smartphone size={14} style={{ marginRight: 4 }} /> Send SMS
                </button>
            </div>

            <form className="chat-input-area" onSubmit={handleSend}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your health concern..."
                    disabled={loading}
                />
                <button type="submit" disabled={loading}>
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
}

export default App;
