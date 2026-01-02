
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeLoanTerms = async (loanDetails: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a financial advisor for Loanbnb. Analyze these loan terms and provide a transparent, easy-to-understand breakdown of risks, benefits, and costs in simple language. Format as a bulleted list. 
      Terms: ${loanDetails}`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze loan terms at this moment.";
  }
};

export const assessRisk = async (userData: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Review this borrower data and provide a risk assessment profile (Low, Medium, High) with 3 reasoning points. Be objective and cautious.
      Borrower Data: ${userData}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING },
            reasoning: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendation: { type: Type.STRING }
          },
          required: ["riskLevel", "reasoning", "recommendation"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Risk Assessment Error:", error);
    return null;
  }
};
