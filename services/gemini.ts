import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates text for one-off tasks using the specified Gemini model.
 * @param prompt The text prompt to send to the model.
 * @param modelType The type of model to use ('flash' for fast tasks, 'pro' for complex tasks).
 * @returns The generated text as a string.
 */
export const generateGeminiText = async (prompt: string, modelType: 'flash' | 'pro'): Promise<string> => {
  const modelName = modelType === 'pro' ? 'gemini-3-pro-preview' : 'gemini-2.5-flash';
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text || "No se pudo generar una respuesta.";
  } catch (error) {
    console.error(`Error generating text with ${modelName}:`, error);
    return "Hubo un error al contactar la IA. Por favor, verifica la configuración y vuelve a intentarlo.";
  }
};

/**
 * Creates a new chat session with a specified system instruction.
 * @param systemInstruction The initial instruction for the AI model.
 * @param modelType The model to use, 'flash' for speed, 'pro' for complex reasoning.
 * @returns A Chat instance.
 */
export const createGeminiChat = (systemInstruction: string, modelType: 'flash' | 'pro' = 'flash'): Chat => {
  const modelName = modelType === 'pro' ? 'gemini-3-pro-preview' : 'gemini-2.5-flash';
  
  const chatParams: {
    model: string;
    config: {
      systemInstruction: string;
      temperature: number;
      thinkingConfig?: { thinkingBudget: number };
    };
  } = {
    model: modelName,
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
    },
  };

  if (modelType === 'pro') {
    chatParams.config.thinkingConfig = { thinkingBudget: 32768 };
  }

  return ai.chats.create(chatParams);
};