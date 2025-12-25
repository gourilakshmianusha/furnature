
import { GoogleGenAI, Type } from "@google/genai";
import { DesignPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateDesignPlan = async (prompt: string): Promise<DesignPlan> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `IMPORTANT: You are an INTERIOR DESIGN specialist only. Do NOT provide advice on exterior architecture, landscaping, or outdoor structures. If the prompt asks for exterior work, ignore those parts or explain that you only handle interior spaces. Generate a detailed interior design plan based on this request: "${prompt}". Provide a color palette, a full description, furniture suggestions, and lighting advice.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          style: { type: Type.STRING },
          palette: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Hex codes for the color palette"
          },
          description: { type: Type.STRING },
          furnitureSuggestions: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          lightingAdvice: { type: Type.STRING }
        },
        required: ["style", "palette", "description", "furnitureSuggestions", "lightingAdvice"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateMoodBoardImage = async (prompt: string): Promise<string | null> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High-quality photorealistic INTERIOR ONLY mood board for: ${prompt}. Professional architectural photography of indoor spaces only. No exterior landscapes, no building facades, no garden design. Focus on indoor lighting, high-end indoor furniture, and interior textures.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const getChatResponse = async (history: { role: string, parts: { text: string }[] }[]) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are Vivre, a world-class senior interior designer. You specialize EXCLUSIVELY in interior spaces (rooms, offices, commercial interiors). You DO NOT provide advice or services for exterior architecture, landscaping, or outdoor areas. If asked about exterior work, politely decline and steer the conversation back to interior aesthetics, spatial planning, color theory, furniture, and indoor lighting. Be elegant, helpful, and sophisticated."
    }
  });

  // Extract latest message
  const latestMessage = history[history.length - 1].parts[0].text;
  
  const response = await chat.sendMessage({ message: latestMessage });
  return response.text;
};
