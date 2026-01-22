
import React, { useState, useRef, useEffect } from "react";
// 1. Google SDK import
import { GoogleGenerativeAI } from "@google/generative-ai";

// 2. API Key setup
const API_KEY = "AIzaSyCPVcmjcKXrYLyBM3jKUx4QwYPudfapaOQ";
const genAI = new GoogleGenerativeAI(API_KEY);

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Welcome to Pakistan International Airlines! How can I assist you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    'How do I book a flight?',
    'What is the baggage allowance?',
    'Flight timings from Karachi to Dubai?',
    'What is the cancellation policy?',
    'How does check-in work?',
    'Tell me about loyalty program'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Updated handleSend Logic ---
  // const handleSend = async (question = input) => {
  //   if (!question.trim()) return;

  //   const userMessage = { role: 'user', content: question };
  //   setMessages(prev => [...prev, userMessage]);
  //   setInput('');
  //   setLoading(true);

  //   try {
  //     // 1. Initialize Gemini Model
  //     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
  //     // Instruction for AI
  //     const contextPrompt = `You are a professional and helpful customer support assistant for Pakistan International Airlines (PIA). 
  //     Answer the following user query accurately and politely. 
  //     User asks: ${question}`;

  //     // 2. Generate Content
  //     const result = await model.generateContent(contextPrompt);
  //     const response = await result.response;
  //     const text = response.text(); 

  //     if (text) {
  //       const assistantMessage = {
  //         role: 'assistant',
  //         content: text
  //       };
  //       setMessages(prev => [...prev, assistantMessage]);
  //     } else {
  //       throw new Error("Empty response from AI");
  //     }

  //   } catch (error) {
  //     console.error("FULL ERROR DETAILS:", error);
      
  //     // Screen alert for debugging
  //     alert("Error detail: " + error.message);
      
  //     setMessages(prev => [...prev, {
  //       role: 'assistant',
  //       content: "I apologize, but I encountered a technical issue: " + error.message
  //     }]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };



  const handleSend = async (question = input) => {
  if (!question.trim()) return;

  setMessages(prev => [...prev, { role: "user", content: question }]);
  setInput("");
  setLoading(true);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `You are a professional customer support agent for Pakistan International Airlines (PIA).
Answer clearly and politely.

User question: ${question}`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 200
          }
        })
      }
    );

    const data = await response.json();
    console.log("API RESPONSE:", data);

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn’t generate a response.";

    setMessages(prev => [...prev, { role: "assistant", content: text }]);

  } catch (error) {
    setMessages(prev => [
      ...prev,
      { role: "assistant", content: "Technical issue: " + error.message }
    ]);
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      {/* Small Chatbot Icon */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed', bottom: '24px', right: '24px', width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white', borderRadius: '50%', border: 'none', cursor: 'pointer',
            fontSize: '28px', boxShadow: '0 4px 20px rgba(22, 163, 74, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            transition: 'all 0.3s ease', animation: 'pulse 2s infinite'
          }}
        >
          💬
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', width: '380px', height: '550px',
          background: 'white', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          display: 'flex', flexDirection: 'column', zIndex: 1000, overflow: 'hidden',
          animation: 'slideUp 0.3s ease'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '28px' }}>✈️</span>
              <div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>PIA AI Assistant</h3>
                <p style={{ margin: 0, fontSize: '11px', opacity: 0.9 }}>Pakistan International Airlines</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '50%' }}>✕</button>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', background: '#f9fafb' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '8px', marginBottom: '12px', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                {msg.role === 'assistant' && <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>🤖</div>}
                <div style={{
                  maxWidth: '75%', padding: '10px 14px', borderRadius: '12px', fontSize: '13px', lineHeight: '1.5',
                  background: msg.role === 'user' ? '#16a34a' : 'white',
                  color: msg.role === 'user' ? 'white' : '#1f2937',
                  boxShadow: msg.role === 'assistant' ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                  border: msg.role === 'assistant' ? '1px solid #e5e7eb' : 'none'
                }}>
                  {msg.content}
                </div>
                {msg.role === 'user' && <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>👤</div>}
              </div>
            ))}
            
            {loading && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🤖</div>
                <div style={{ background: 'white', padding: '10px 14px', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '8px', height: '8px', background: '#16a34a', borderRadius: '50%', animation: 'bounce 1s infinite' }}></div>
                    <div style={{ width: '8px', height: '8px', background: '#16a34a', borderRadius: '50%', animation: 'bounce 1s infinite 0.2s' }}></div>
                    <div style={{ width: '8px', height: '8px', background: '#16a34a', borderRadius: '50%', animation: 'bounce 1s infinite 0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div style={{ padding: '12px 16px', background: 'white', borderTop: '1px solid #e5e7eb' }}>
              <p style={{ fontSize: '11px', color: '#6b7280', margin: '0 0 8px 0', fontWeight: '500' }}>Suggested questions:</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {suggestedQuestions.map((q, idx) => (
                  <button key={idx} onClick={() => handleSend(q)} style={{ padding: '8px 12px', fontSize: '12px', background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', borderRadius: '8px', cursor: 'pointer', textAlign: 'left' }}>{q}</button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div style={{ padding: '12px', background: 'white', borderTop: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text" value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
                placeholder="Type your question..."
                disabled={loading}
                style={{ flex: 1, padding: '10px 12px', fontSize: '13px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
              />
              <button
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                style={{ padding: '10px 16px', background: loading || !input.trim() ? '#d1d5db' : '#16a34a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse { 0%, 100% { box-shadow: 0 4px 20px rgba(22, 163, 74, 0.4); } 50% { box-shadow: 0 4px 30px rgba(22, 163, 74, 0.6); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      `}</style>
    </>
  );
}