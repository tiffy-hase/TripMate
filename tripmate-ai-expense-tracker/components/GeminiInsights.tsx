
import React, { useState } from 'react';
import { Trip, Expense, Budget } from '../types';
import { getSpendingAnalysis } from '../services/geminiService';
import { SparklesIcon } from './icons';

interface GeminiInsightsProps {
  trip: Trip;
  expenses: Expense[];
  budgets: Budget[];
}

const GeminiInsights: React.FC<GeminiInsightsProps> = ({ trip, expenses, budgets }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [insights, setInsights] = useState('');

  const handleGetInsights = async () => {
    setIsLoading(true);
    setInsights('');
    const result = await getSpendingAnalysis(trip, expenses, budgets);
    setInsights(result);
    setIsLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-800">AI Spending Assistant</h3>
        <button
          onClick={handleGetInsights}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-violet-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
        >
          <SparklesIcon className="w-5 h-5" />
          {isLoading ? 'Analyzing...' : 'Get Insights'}
        </button>
      </div>
      {isLoading && (
        <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
        </div>
      )}
      {insights && (
        <div className="prose prose-sm max-w-none bg-slate-50 p-4 rounded-lg border border-slate-200">
          <pre className="whitespace-pre-wrap font-sans text-slate-700">{insights}</pre>
        </div>
      )}
      {!isLoading && !insights && (
         <div className="text-center py-6 bg-slate-50 rounded-lg">
            <p className="text-slate-600">Click the button to get personalized savings tips!</p>
            <p className="text-xs text-slate-400 mt-1">Powered by Gemini</p>
        </div>
      )}
    </div>
  );
};

export default GeminiInsights;
