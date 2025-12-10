import { GoogleGenAI } from "@google/genai";
import { ImageSize } from "../types";

// Helper to ensure we have a client with the correct key context
// Since we are using gemini-3-pro-image-preview, we rely on the user-selected key via window.aistudio
const getAiClient = (): GoogleGenAI => {
  // The prompt guidelines state the key is injected via process.env.API_KEY automatically 
  // after selection, but we should reinstantiate to be safe if the key changed.
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateZootopiaImage = async (
  prompt: string,
  size: ImageSize
): Promise<string> => {
  const ai = getAiClient();
  
  // Zootopia style enforcement in prompt
  const enhancedPrompt = `Zootopia style 3D animation render. ${prompt}. High quality, vibrant colors, detailed fur textures, anthropomorphic animals in a modern city setting.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: enhancedPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size, 
        },
      },
    });

    // Extract image from response parts
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64EncodeString = part.inlineData.data;
                return `data:image/png;base64,${base64EncodeString}`;
            }
        }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};