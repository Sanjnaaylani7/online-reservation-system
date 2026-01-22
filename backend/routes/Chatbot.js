const express = require('express');
const router = express.Router();
const ChatHistory = require('../models/ChatHistory');

// Send message to chatbot
router.post('/chat', async (req, res) => {
  try {
    const { message, userId, sessionId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Call Anthropic API
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `You are a professional AI assistant for Pakistan International Airlines (PIA). 
          Provide helpful, accurate, and friendly information about flights, bookings, policies, baggage, check-in procedures, and general airline services.
          Keep responses clear, concise, and professional.
          
          Customer question: ${message}`
        }]
      })
    });
    
    const data = await response.json();
    const assistantReply = data.content[0].text;
    
    // Save to MongoDB (optional - only if userId and sessionId provided)
    if (userId && sessionId) {
      await ChatHistory.findOneAndUpdate(
        { userId, sessionId },
        {
          $push: {
            messages: [
              { role: 'user', content: message },
              { role: 'assistant', content: assistantReply }
            ]
          }
        },
        { upsert: true, new: true }
      );
    }
    
    res.json({ reply: assistantReply });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Get chat history
router.get('/history/:userId/:sessionId', async (req, res) => {
  try {
    const { userId, sessionId } = req.params;
    const history = await ChatHistory.findOne({ userId, sessionId });
    res.json(history || { messages: [] });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

module.exports = router;