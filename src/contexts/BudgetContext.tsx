import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface BudgetLimit {
  id: number;
  categoryId: number;
  categoryName: string;
  limitAmount: number;
  currentSpent: number;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  isActive: boolean;
  createdAt: string;
}

interface BudgetContextType {
  limits: BudgetLimit[];
  addLimit: (limit: Omit<BudgetLimit, 'id' | 'currentSpent' | 'createdAt'>) => void;
  updateLimit: (id: number, updates: Partial<BudgetLimit>) => void;
  deleteLimit: (id: number) => void;
  checkBudget: (categoryName: string, amount: number) => { allowed: boolean; message: string };
  recalculateSpent: () => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within BudgetProvider');
  }
  return context;
};

interface BudgetProviderProps {
  children: ReactNode;
}

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [limits, setLimits] = useState<BudgetLimit[]>(() => {
    const saved = localStorage.getItem('budgetLimits');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('budgetLimits', JSON.stringify(limits));
  }, [limits]);

  const recalculateSpent = useCallback(() => {
    console.log('recalculateSpent вызван');
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');

    const updatedLimits = limits.map(limit => {
      const categoryTransactions = transactions.filter((t: any) =>
        t.type === 'расход' && t.category === limit.categoryName
      );

      const spent = categoryTransactions.reduce((sum: number, t: any) => sum + t.amount, 0);

      return { ...limit, currentSpent: spent };
    });

    setLimits(updatedLimits);
  }, [limits]);

  const addLimit = (newLimitData: Omit<BudgetLimit, 'id' | 'currentSpent' | 'createdAt'>) => {
    const newLimit: BudgetLimit = {
      ...newLimitData,
      id: Date.now(),
      currentSpent: 0,
      createdAt: new Date().toISOString(),
    };

    setLimits(prev => [...prev, newLimit]);
  };

  const updateLimit = (id: number, updates: Partial<BudgetLimit>) => {
    setLimits(prev => prev.map(limit =>
      limit.id === id ? { ...limit, ...updates } : limit
    ));
  };

  const deleteLimit = (id: number) => {
    setLimits(prev => prev.filter(limit => limit.id !== id));
  };

  const checkBudget = (categoryName: string, amount: number): { allowed: boolean; message: string } => {
    const limit = limits.find(l =>
      l.categoryName === categoryName &&
      l.isActive
    );

    if (!limit) {
      return { allowed: true, message: '' };
    }

    const now = new Date();
    const limitDate = new Date(limit.createdAt);
    let isValidPeriod = true;

    switch (limit.period) {
      case 'daily':
        isValidPeriod = now.toDateString() === limitDate.toDateString();
        break;
      case 'weekly':
        const weekStart = new Date(limitDate);
        weekStart.setDate(limitDate.getDate() - limitDate.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        isValidPeriod = now >= weekStart && now <= weekEnd;
        break;
      case 'monthly':
        isValidPeriod =
          now.getMonth() === limitDate.getMonth() &&
          now.getFullYear() === limitDate.getFullYear();
        break;
      case 'yearly':
        isValidPeriod = now.getFullYear() === limitDate.getFullYear();
        break;
    }

    if (!isValidPeriod) {
      return { allowed: true, message: 'Период лимита истек' };
    }

    if (limit.currentSpent + amount > limit.limitAmount) {
      const remaining = limit.limitAmount - limit.currentSpent;
      return {
        allowed: false,
        message: `Превышен лимит по категории "${categoryName}"! Доступно: ${remaining.toFixed(2)} ₽`
      };
    }

    return { allowed: true, message: '' };
  };

  useEffect(() => {
    recalculateSpent();
  }, []);

  return (
    <BudgetContext.Provider value={{
      limits,
      addLimit,
      updateLimit,
      deleteLimit,
      checkBudget,
      recalculateSpent,
    }}>
      {children}
    </BudgetContext.Provider>
  );
};