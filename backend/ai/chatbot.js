// backend/ai/chatbot.js
const { Configuration, OpenAIApi } = require("openai");

// apna OpenAI API key environment variable mein rakho
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

async function getChatbotResponse(userMessage) {
  try {
    const response = await openai.createChatCompletion({
      model: "gpt-3.5-turbo", // ya gpt-4
      messages: [
        { role: "system", content: "You are a helpful assistant for an airline reservation system." },
        { role: "user", content: userMessage },
      ],
    });

    return response.data.choices[0].message.content;
  } catch (err) {
    console.error(err);
    return "Sorry, I am unable to answer right now.";
  }
}

module.exports = { getChatbotResponse };
