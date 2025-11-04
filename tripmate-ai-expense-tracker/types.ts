
export interface Trip {
  id: string;
  name: string;
  totalBudget: number;
  currentSpent: number;
}

export interface Expense {
  id: string;
  tripId: string;
  amount: number;
  category: ExpenseCategory;
  timestamp: string;
  description: string;
}

export interface Budget {
  id: string;
  tripId: string;
  category: ExpenseCategory;
  budgetLimit: number;
  actualSpent: number;
}

export enum ExpenseCategory {
  FOOD = 'Food & Drink',
  TRANSPORT = 'Transport',
  ACCOMMODATION = 'Accommodation',
  ACTIVITIES = 'Activities',
  SHOPPING = 'Shopping',
  OTHER = 'Other',
}
