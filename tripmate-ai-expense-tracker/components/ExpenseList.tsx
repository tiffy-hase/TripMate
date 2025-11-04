
import React from 'react';
import { Expense } from '../types';
import CategoryIcon from './icons';

interface ExpenseListProps {
  expenses: Expense[];
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Expenses</h3>
      <div className="space-y-3">
        {expenses.length > 0 ? [...expenses].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(expense => (
          <div key={expense.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-slate-200 rounded-full">
                <CategoryIcon category={expense.category} className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{expense.description}</p>
                <p className="text-sm text-slate-500">{new Date(expense.timestamp).toLocaleDateString()}</p>
              </div>
            </div>
            <p className="font-bold text-slate-800">-${expense.amount.toFixed(2)}</p>
          </div>
        )) : (
            <div className="text-center py-10">
                <p className="text-slate-500">No expenses logged yet.</p>
                <p className="text-sm text-slate-400">Click 'Add Expense' to get started!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseList;
