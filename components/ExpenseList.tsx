
import React, { useState } from 'react';
import { Expense, Currency } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { exportToCSV } from '../utils/csvExport';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  currency: Currency;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete, currency }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = expenses
    .filter(e => 
      e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors duration-300">
      <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Audit Log</h2>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-0.5">{expenses.length} Entries Record</p>
        </div>
        <div className="flex gap-3">
          <div className="relative group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search memo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-700 focus:outline-none w-full md:w-56 transition-all dark:text-white"
            />
          </div>
          <button
            onClick={() => exportToCSV(expenses)}
            className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 active:scale-95"
          >
            Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-600 text-[9px] font-bold uppercase tracking-[0.2em]">
              <th className="px-8 py-4">Execution Date</th>
              <th className="px-8 py-4">Narrative</th>
              <th className="px-8 py-4">Category</th>
              <th className="px-8 py-4 text-right">Magnitude</th>
              <th className="px-8 py-4 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <tr key={expense.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all animate-fade-in">
                  <td className="px-8 py-5 text-[11px] font-medium text-slate-400 dark:text-slate-500 tabular-nums">
                    {new Date(expense.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-8 py-5 text-xs font-bold text-slate-800 dark:text-slate-200">
                    {expense.description}
                  </td>
                  <td className="px-8 py-5">
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider"
                      style={{ 
                        backgroundColor: `${CATEGORY_COLORS[expense.category]}15`, 
                        color: CATEGORY_COLORS[expense.category] 
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}></span>
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm text-right font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    <span className="text-[10px] text-slate-300 dark:text-slate-600 mr-1">{currency.symbol}</span>
                    {expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button
                      onClick={() => onDelete(expense.id)}
                      className="text-slate-200 dark:text-slate-700 hover:text-red-500 dark:hover:text-red-400 transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                   <div className="flex flex-col items-center opacity-20 grayscale">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Zero Traffic</span>
                   </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseList;
