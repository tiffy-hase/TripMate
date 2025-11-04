
import React, { useState, useEffect, useMemo } from 'react';
import { Trip, Expense, Budget, ExpenseCategory } from './types';
import TripSummary from './components/TripSummary';
import BudgetOverview from './components/BudgetOverview';
import ExpenseList from './components/ExpenseList';
import AddExpenseForm from './components/AddExpenseForm';
import GeminiInsights from './components/GeminiInsights';
import { PlusIcon } from './components/icons';

// Mock Data Hook
const useMockData = () => {
    const [trip, setTrip] = useState<Trip>({
        id: 'trip-1',
        name: 'Weekend in Paris',
        totalBudget: 1500,
        currentSpent: 0,
    });

    const [expenses, setExpenses] = useState<Expense[]>([]);
    
    const [budgets, setBudgets] = useState<Budget[]>([
        { id: 'b1', tripId: 'trip-1', category: ExpenseCategory.FOOD, budgetLimit: 400, actualSpent: 0 },
        { id: 'b2', tripId: 'trip-1', category: ExpenseCategory.TRANSPORT, budgetLimit: 200, actualSpent: 0 },
        { id: 'b3', tripId: 'trip-1', category: ExpenseCategory.ACCOMMODATION, budgetLimit: 600, actualSpent: 0 },
        { id: 'b4', tripId: 'trip-1', category: ExpenseCategory.ACTIVITIES, budgetLimit: 300, actualSpent: 0 },
    ]);

    // Recalculate totals whenever expenses change
    useEffect(() => {
        const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        
        const newBudgets = budgets.map(budget => {
            const spentInCategory = expenses
                .filter(e => e.category === budget.category)
                .reduce((sum, e) => sum + e.amount, 0);
            return { ...budget, actualSpent: spentInCategory };
        });

        setTrip(prevTrip => ({ ...prevTrip, currentSpent: totalSpent }));
        setBudgets(newBudgets);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [expenses]);
    
    return { trip, expenses, budgets, setExpenses };
};


const App: React.FC = () => {
  const { trip, expenses, budgets, setExpenses } = useMockData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleAddExpense = (newExpenseData: Omit<Expense, 'id' | 'tripId'>) => {
    const newExpense: Expense = {
      ...newExpenseData,
      id: `exp-${Date.now()}`,
      tripId: trip.id,
    };
    setExpenses(prevExpenses => [...prevExpenses, newExpense]);
  };
  
  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-slate-900">TripMate AI Dashboard</h1>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <TripSummary trip={trip} />
            <BudgetOverview budgets={budgets} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <GeminiInsights trip={trip} expenses={expenses} budgets={budgets} />
            <ExpenseList expenses={expenses} />
          </div>

        </div>
      </main>
      
      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform hover:scale-110"
        aria-label="Add new expense"
      >
        <PlusIcon className="w-6 h-6" />
      </button>

      <AddExpenseForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddExpense={handleAddExpense}
      />
    </div>
  );
};

export default App;
