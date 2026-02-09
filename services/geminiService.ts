
import { GoogleGenAI, Type } from "@google/genai";
import { Expense } from "../types";

export const getSpendingInsights = async (expenses: Expense[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const expenseSummary = expenses.map(e => `${e.date}: ${e.amount} on ${e.category} (${e.description})`).join('\n');

  const prompt = `
    As a professional financial advisor, analyze these monthly expenses:
    ${expenseSummary}

    Provide:
    1. A detailed executive summary of spending habits.
    2. 3 highly actionable saving tips tailored to the data.
    3. Recommended budget allocations (percentages) for each category based on these spending patterns to optimize savings.

    Format the response as JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            allocations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  recommendedPercentage: { type: Type.NUMBER },
                  reason: { type: Type.STRING }
                },
                required: ["category", "recommendedPercentage", "reason"]
              }
            }
          },
          required: ["summary", "suggestions", "allocations"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error fetching AI insights:", error);
    throw error;
  }
};
