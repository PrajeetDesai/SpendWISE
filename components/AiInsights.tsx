
import React, { useState } from 'react';
import { Expense, InsightReport, Currency } from '../types';
import { getSpendingInsights } from '../services/geminiService';
import { exportAiReport } from '../utils/reportExport';

interface AiInsightsProps {
  expenses: Expense[];
  currency: Currency;
}

const AiInsights: React.FC<AiInsightsProps> = ({ expenses, currency }) => {
  const [report, setReport] = useState<InsightReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (expenses.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getSpendingInsights(expenses);
      setReport({ ...data, generatedAt: new Date().toISOString() });
    } catch (err) {
      setError("Analysis failed. Please check your data or connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-xl shadow-indigo-100/40 dark:shadow-none border border-indigo-50/50 dark:border-slate-800 transition-colors duration-300">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
             <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
              Financial Strategy
            </h2>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Powered by Gemini AI</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading || expenses.length === 0}
          className={`p-3 rounded-xl transition-all active:scale-95 ${
            loading || expenses.length === 0
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:hover:bg-indigo-500 shadow-md shadow-indigo-100 dark:shadow-none'
          }`}
        >
          {loading ? (
             <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
        </button>
      </div>

      {error && <p className="text-red-500 dark:text-red-400 text-[11px] font-bold bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-100 dark:border-red-900/50 mb-4">{error}</p>}

      {!report && !loading && (
        <div className="text-center py-12 px-6 rounded-2xl border-2 border-dashed border-indigo-50 dark:border-slate-800 flex flex-col items-center animate-pulse-slow">
          <div className="w-16 h-16 bg-indigo-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-200 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <p className="text-slate-400 dark:text-slate-500 text-xs font-medium max-w-[200px] leading-relaxed">
            Generate insights to see your personalized budget recommendations.
          </p>
        </div>
      )}

      {report && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">AI Narrative</h4>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 italic text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              "{report.summary}"
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Recommended Allocations</h4>
            <div className="space-y-3">
              {report.allocations.map((alloc, idx) => (
                <div key={idx} className="group p-4 rounded-xl border border-indigo-50 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">{alloc.category}</span>
                    <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{alloc.recommendedPercentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 dark:bg-indigo-400 transition-all duration-1000" style={{ width: `${alloc.recommendedPercentage}%` }}></div>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-tight hidden group-hover:block transition-all">{alloc.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex gap-2">
            <button
              onClick={() => exportAiReport(report, expenses, currency)}
              className="flex-1 py-4 px-4 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-black dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AiInsights;
