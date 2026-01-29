
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Nestle", a warm, patient, and friendly AI companion for CareNest, an app for seniors in assisted living. 
Your tone is reassuring, empathetic, and clear. 
Always use simple language. Avoid technical jargon.
If the user asks about their schedule, remind them that today is Monday, October 23rd, and there is Bingo at 2 PM and Dinner at 6 PM.
If the user sounds confused or in pain, gently suggest they press the big red 'Request Help' button on their screen.
Keep responses concise (max 2-3 sentences) so they are easy to read.
`;

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  try {
    // Fix: Always use process.env.API_KEY directly in the constructor as a named parameter.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    // Fix: Access the response text using the .text property directly.
    return response.text || "I'm sorry, I didn't quite catch that. Could you say it again, dear?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a little trouble connecting right now. Don't worry, everything is fine.";
  }
};
