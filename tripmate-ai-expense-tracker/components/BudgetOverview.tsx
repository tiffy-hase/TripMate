
import React from 'react';
import { Budget } from '../types';
import CategoryIcon from './icons';

interface BudgetOverviewProps {
  budgets: Budget[];
}

const BudgetOverview: React.FC<BudgetOverviewProps> = ({ budgets }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Category Budgets</h3>
      <div className="space-y-4">
        {budgets.length > 0 ? budgets.map(budget => {
          const percentage = budget.budgetLimit > 0 ? (budget.actualSpent / budget.budgetLimit) * 100 : 0;
          const progressBarColor = percentage > 100 ? 'bg-red-500' : percentage > 80 ? 'bg-yellow-500' : 'bg-green-500';

          return (
            <div key={budget.id}>
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                    <CategoryIcon category={budget.category} className="w-5 h-5 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">{budget.category}</span>
                </div>
                <span className="text-sm text-slate-500">${budget.actualSpent.toFixed(2)} / ${budget.budgetLimit.toFixed(2)}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className={`${progressBarColor} h-2 rounded-full transition-all duration-500`} 
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
            </div>
          );
        }) : (
          <p className="text-sm text-slate-500 text-center py-4">No category budgets have been set for this trip yet.</p>
        )}
      </div>
    </div>
  );
};

export default BudgetOverview;
