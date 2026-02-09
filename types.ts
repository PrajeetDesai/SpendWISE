
export type Category = 'Food' | 'Transport' | 'Housing' | 'Entertainment' | 'Shopping' | 'Health' | 'Other';

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string;
  description: string;
}

export interface BudgetAllocation {
  category: string;
  recommendedPercentage: number;
  reason: string;
}

export interface InsightReport {
  summary: string;
  suggestions: string[];
  allocations: BudgetAllocation[];
  generatedAt: string;
}
