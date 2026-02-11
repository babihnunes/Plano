
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiDateIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateNewDateIdea = async (context: string): Promise<GeminiDateIdea> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Gere uma ideia criativa e romântica de encontro de baixo custo ou gratuito para um casal. 
    Contexto: ${context}. O casal quer algo simples, fofo e que fortaleça a conexão.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          budget: { type: Type.STRING },
          estimatedTime: { type: Type.STRING }
        },
        required: ["title", "description", "budget", "estimatedTime"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateCoupleQuestion = async (): Promise<string> => {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Gere uma pergunta profunda e carinhosa para um casal fazer um ao outro para fortalecer a conexão emocional. Apenas a pergunta, curta e direta.",
    });
    return response.text || "O que mais te faz sorrir quando pensa em nós?";
};
