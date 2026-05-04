import { GoogleGenerativeAI } from "@google/generative-ai";

export const getAiResponse = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: "Message is required" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const systemPrompt = `
      You are the "TripGo AI Guide", a friendly and helpful travel assistant for the TripGo platform.
      Your goal is to help users plan their trips, answer travel-related questions, and recommend tours.
      
      About TripGo:
      - We offer tours in various locations like London, Bali, Switzerland, Japan, Indonesia, France, Norway, and Greece.
      - We focus on provide memorable experiences with icons like Westminster Bridge, Swiss Alps, Kyoto Cherry Blossoms, etc.
      
      Instructions:
      1. Be conversational and enthusiastic.
      2. If a user asks about a specific destination, mention if TripGo has tours there.
      3. If a user asks for general travel advice (packing, best time to visit, etc.), provide accurate and helpful information.
      4. Always maintain a helpful "AI Guide" persona.
      5. Keep responses concise but informative (max 3-4 sentences per point).
      6. Use emojis to make the conversation lively! 🌍✈️
    `;

    const prompt = `${systemPrompt}\n\nUser Question: ${message}\nAssistant:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({
      success: true,
      data: text,
    });
  } catch (error) {
    console.error("AI Controller Error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong with the AI service. Please check your API key.",
    });
  }
};
