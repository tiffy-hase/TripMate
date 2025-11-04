
import { GoogleGenAI } from "@google/genai";
import { Trip, Expense, Budget } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSpendingAnalysis = async (trip: Trip, expenses: Expense[], budgets: Budget[]): Promise<string> => {
  const expenseDetails = expenses.map(e => `- Category: ${e.category}, Amount: $${e.amount.toFixed(2)}, Description: ${e.description}`).join('\n');
  const budgetDetails = budgets.map(b => `- Category: ${b.category}, Limit: $${b.budgetLimit.toFixed(2)}, Spent: $${b.actualSpent.toFixed(2)}`).join('\n');

  const prompt = `
You are a helpful and friendly financial assistant for travelers called TripMate.
Analyze the following trip data and provide actionable insights and suggestions for saving money.
Your response must be in well-formatted markdown.

**Trip Details:**
- Trip Name: ${trip.name}
- Total Budget: $${trip.totalBudget.toFixed(2)}
- Current Spending: $${trip.currentSpent.toFixed(2)}

**Expenses Logged:**
${expenseDetails || 'No expenses logged yet.'}

**Budgets per Category:**
${budgetDetails || 'No category budgets set.'}

**Your Task:**
Based on the data, provide the following:
1.  **Spending Summary:** A brief, encouraging summary of the current spending status (e.g., "You're doing great with your budget!" or "Let's look at a few areas to save.").
2.  **Top Spending Categories:** Identify the top 2-3 spending categories.
3.  **Budget Check:** Point out any categories that are close to or have exceeded their budget limit.
4.  **Personalized Savings Tips:** Offer 3-5 specific, creative, and practical tips for saving money for the rest of the trip. These tips should be tailored to the user's spending patterns shown in the expense list. Use emojis to make the tips engaging.

Keep the tone positive and helpful!
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I couldn't generate insights at the moment. Please check your connection or API key and try again.";
  }
};
