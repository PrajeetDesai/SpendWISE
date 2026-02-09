
import { Category, Currency } from './types';

export const CATEGORIES: Category[] = ['Food', 'Transport', 'Housing', 'Entertainment', 'Shopping', 'Health', 'Other'];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#F87171',        // Red-400
  Transport: '#38BDF8',   // Sky-400
  Housing: '#4ADE80',     // Emerald-400
  Entertainment: '#FACC15', // Yellow-400
  Shopping: '#C084FC',    // Purple-400
  Health: '#F472B6',      // Pink-400
  Other: '#94A3B8',       // Slate-400
};

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
];

export const DEFAULT_CURRENCY = CURRENCIES[0];
