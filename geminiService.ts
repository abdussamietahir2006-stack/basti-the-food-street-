
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFoodRecommendation = async (mood: string, diet: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is feeling ${mood} and prefers ${diet}. Based on Basti: The Food Street menu (Pakistani Karahis, BBQ Platter, Burgers, Pasta, Asian Fusion), suggest exactly 3 dishes with short appetising descriptions.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              dish: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ['dish', 'reason']
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
