import { GoogleGenAI } from "@google/genai";

export const handler = async (event: any, context: any) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  
  try {
    if (!process.env.GEMINI_API_KEY) {
      return { 
        statusCode: 500, 
        body: JSON.stringify({ 
          error: "API key missing. Please add GEMINI_API_KEY to your Netlify Environment Variables.",
        }) 
      };
    }

    const ai = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } }
    });
    
    let body = event.body;
    if (event.isBase64Encoded) {
      body = Buffer.from(body, 'base64').toString('utf8');
    }
    const { messages } = JSON.parse(body);
    
    if (!messages || !Array.isArray(messages)) {
      return { statusCode: 400, body: JSON.stringify({ error: "Invalid request format" }) };
    }
    
    const prompt = "Chat History:\n" + messages.map((m: any) => `${m.sender.toUpperCase()}: ${m.text}`).join('\n') + "\n\nAGENT:";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful AI medical assistant for Medicare Hospital. You can answer basic questions about diseases, symptoms, and provide general health guidance. Always remind patients to consult a real human doctor for serious conditions. Keep responses friendly, professional, concise, and easy to understand for patients.",
      }
    });
    
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: response.text })
    };
  } catch (error: any) {
    console.error("AI Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message || "Failed to fetch response" })
    };
  }
};
