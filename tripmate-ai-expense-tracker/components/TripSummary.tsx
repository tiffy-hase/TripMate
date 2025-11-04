
import React from 'react';
import { Trip } from '../types';

interface TripSummaryProps {
  trip: Trip;
}

const TripSummary: React.FC<TripSummaryProps> = ({ trip }) => {
  const remaining = trip.totalBudget - trip.currentSpent;
  const spentPercentage = trip.totalBudget > 0 ? (trip.currentSpent / trip.totalBudget) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-sm font-medium text-slate-500">Trip Overview</h2>
      <p className="text-3xl font-bold text-slate-800 mt-1">{trip.name}</p>
      
      <div className="mt-6">
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full" 
            style={{ width: `${spentPercentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-sm text-slate-600">
          <span>Spent: ${trip.currentSpent.toFixed(2)}</span>
          <span>Budget: ${trip.totalBudget.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4">
        <p className="text-sm text-slate-500">Remaining Balance</p>
        <p className={`text-2xl font-bold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          ${remaining.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default TripSummary;
