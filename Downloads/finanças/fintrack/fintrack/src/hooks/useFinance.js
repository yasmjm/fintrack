import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'fintrack_v1';

const defaultData = {
  transactions: [],
  budgets: [],
  goals: [],
  categories: [
    { id: 'alimentacao', name: 'Alimentação', icon: '🍽️', color: '#22d47e' },
    { id: 'transporte', name: 'Transporte', icon: '🚗', color: '#4f8ef0' },
    { id: 'moradia', name: 'Moradia', icon: '🏠', color: '#f0a14f' },
    { id: 'saude', name: 'Saúde', icon: '💊', color: '#f04f5e' },
    { id: 'lazer', name: 'Lazer', icon: '🎮', color: '#7c5cfc' },
    { id: 'educacao', name: 'Educação', icon: '📚', color: '#22c4d4' },
    { id: 'vestuario', name: 'Vestuário', icon: '👕', color: '#d47e22' },
    { id: 'outros', name: 'Outros', icon: '📦', color: '#8890a8' },
    { id: 'salario', name: 'Salário', icon: '💼', color: '#22d47e' },
    { id: 'freelance', name: 'Freelance', icon: '💻', color: '#4f8ef0' },
    { id: 'investimentos', name: 'Investimentos', icon: '📈', color: '#f0a14f' },
  ]
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    return { ...defaultData, ...JSON.parse(raw) };
  } catch { return defaultData; }
}

function save(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

export function useFinance() {
  const [data, setData] = useState(load);

  useEffect(() => { save(data); }, [data]);

  const addTransaction = useCallback((tx) => {
    setData(d => ({
      ...d,
      transactions: [{ ...tx, id: Date.now().toString() }, ...d.transactions]
    }));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setData(d => ({ ...d, transactions: d.transactions.filter(t => t.id !== id) }));
  }, []);

  const editTransaction = useCallback((id, updates) => {
    setData(d => ({
      ...d,
      transactions: d.transactions.map(t => t.id === id ? { ...t, ...updates } : t)
    }));
  }, []);

  const addBudget = useCallback((budget) => {
    setData(d => ({
      ...d,
      budgets: [...d.budgets.filter(b => b.categoryId !== budget.categoryId), { ...budget, id: Date.now().toString() }]
    }));
  }, []);

  const deleteBudget = useCallback((id) => {
    setData(d => ({ ...d, budgets: d.budgets.filter(b => b.id !== id) }));
  }, []);

  const addGoal = useCallback((goal) => {
    setData(d => ({ ...d, goals: [{ ...goal, id: Date.now().toString(), savedAmount: 0 }, ...d.goals] }));
  }, []);

  const updateGoal = useCallback((id, updates) => {
    setData(d => ({ ...d, goals: d.goals.map(g => g.id === id ? { ...g, ...updates } : g) }));
  }, []);

  const deleteGoal = useCallback((id) => {
    setData(d => ({ ...d, goals: d.goals.filter(g => g.id !== id) }));
  }, []);

  // Computed
  const getMonthTransactions = (year, month) =>
    data.transactions.filter(t => {
      const d = new Date(t.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });

  const getMonthStats = (year, month) => {
    const txs = getMonthTransactions(year, month);
    const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  };

  const getCategorySpending = (year, month) => {
    const txs = getMonthTransactions(year, month).filter(t => t.type === 'expense');
    const map = {};
    txs.forEach(t => {
      map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
    });
    return map;
  };

  const getBudgetStatus = (year, month) => {
    const spending = getCategorySpending(year, month);
    return data.budgets.map(b => ({
      ...b,
      spent: spending[b.categoryId] || 0,
      percent: Math.min(100, ((spending[b.categoryId] || 0) / b.limit) * 100)
    }));
  };

  const getLast6MonthsData = () => {
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const stats = getMonthStats(d.getFullYear(), d.getMonth());
      months.push({
        label: d.toLocaleDateString('pt-BR', { month: 'short' }),
        ...stats
      });
    }
    return months;
  };

  const totalBalance = data.transactions
    .reduce((s, t) => t.type === 'income' ? s + t.amount : s - t.amount, 0);

  return {
    ...data,
    totalBalance,
    addTransaction,
    deleteTransaction,
    editTransaction,
    addBudget,
    deleteBudget,
    addGoal,
    updateGoal,
    deleteGoal,
    getMonthStats,
    getCategorySpending,
    getBudgetStatus,
    getLast6MonthsData,
    getMonthTransactions,
  };
}
