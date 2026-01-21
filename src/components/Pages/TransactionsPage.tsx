// components/Pages/TransactionsPage.tsx
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Box,
  Typography,
  Container,
  Alert,
  Snackbar,
} from '@mui/material';
import TransactionForm from '../Input/TransactionForm';
import TransactionList from '../Item/TransactionList';
import FilterPanel from '../Filters/FilterPanel';
import Statistics from '../Item/Statistics';
import { categoriesData } from '../Categories/categoriesData';
import { useBudget } from '../../contexts/BudgetContext';

// Типы транзакций и фильтров
export interface Transaction {
  id: number;
  type: 'доход' | 'расход';
  category: string;
  amount: number;
  description: string;
  date: string;
  currency: string;
  currencySymbol: string;
  timestamp: number;
}

interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

export type DateFilterType = 'all' | 'today' | 'week' | 'month' | 'year' | 'custom';

export interface TransactionFilters {
  dateFilter: DateFilterType;
  dateRange: { start: Date | null; end: Date | null };
  categoryIds: number[];
  minAmount: number | null;
  maxAmount: number | null;
  type: 'all' | 'доход' | 'расход' | '';
  searchQuery: string;
}

function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>(categoriesData);
  const [filters, setFilters] = useState<TransactionFilters>({
    dateFilter: 'all',
    dateRange: { start: null, end: null },
    categoryIds: [],
    minAmount: null,
    maxAmount: null,
    type: 'all',
    searchQuery: '',
  });
  const [budgetWarning, setBudgetWarning] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const { checkBudget, recalculateSpent } = useBudget();

  // Загрузка данных при монтировании
  useEffect(() => {
    const loadData = () => {
      const savedTransactions = localStorage.getItem('transactions');
      const savedCategories = localStorage.getItem('categories');

      if (savedTransactions) {
        try {
          const parsedTransactions = JSON.parse(savedTransactions);
          if (Array.isArray(parsedTransactions)) {
            setTransactions(parsedTransactions);
          } else {
            setTransactions([]);
          }
        } catch (e) {
          console.error('Ошибка загрузки транзакций:', e);
          setTransactions([]);
        }
      } else {
        setTransactions([]);
      }

      if (savedCategories) {
        try {
          const parsedCategories = JSON.parse(savedCategories);
          if (Array.isArray(parsedCategories)) {
            setCategories(parsedCategories);
          } else {
            setCategories(categoriesData);
          }
        } catch (e) {
          console.error('Ошибка загрузки категорий:', e);
          setCategories(categoriesData);
        }
      } else {
        setCategories(categoriesData);
      }
    };

    loadData();
  }, []); // Пустой массив - только при монтировании

  // Пересчет потраченного при изменении транзакций
  useEffect(() => {
    const timer = setTimeout(() => {
      recalculateSpent();
    }, 100);

    return () => clearTimeout(timer);
  }, [transactions]); // Только при изменении transactions

  // Сохранение транзакций в localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Сохранение категорий в localStorage
  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const handleAddTransaction = useCallback((newTransaction: any) => {
    if (newTransaction.type === 'расход') {
      const budgetCheck = checkBudget(newTransaction.category, newTransaction.amount);
      if (!budgetCheck.allowed) {
        setBudgetWarning(budgetCheck.message);
        const proceed = window.confirm(
          `${budgetCheck.message}\n\nВы уверены, что хотите добавить эту операцию?`
        );
        if (!proceed) return;
      }
    }

    const transactionWithTimestamp: Transaction = {
      ...newTransaction,
      id: Date.now(),
      timestamp: Date.now(),
      currency: newTransaction.currency || 'RUB',
      currencySymbol: newTransaction.currencySymbol || '₽',
      date: newTransaction.date || new Date().toLocaleDateString('ru-RU')
    };

    const updatedTransactions = [transactionWithTimestamp, ...transactions];
    setTransactions(updatedTransactions);
    setSuccessMessage(`Операция "${newTransaction.category}" добавлена!`);

    // Вызываем событие для обновления бюджета
    window.dispatchEvent(new Event('recalculateBudget'));
  }, [transactions, checkBudget]);

  const handleDeleteTransaction = useCallback((id: number) => {
    const transactionToDelete = transactions.find(t => t.id === id);
    const shouldDelete = window.confirm(
      `Удалить операцию "${transactionToDelete?.category}"?`
    );

    if (shouldDelete) {
      const updatedTransactions = transactions.filter(t => t.id !== id);
      setTransactions(updatedTransactions);
      setSuccessMessage('Операция удалена!');

      // Вызываем событие для обновления бюджета
      window.dispatchEvent(new Event('recalculateBudget'));
    }
  }, [transactions]);

  const handleEditTransaction = useCallback((id: number, updatedTransaction: Partial<Transaction>) => {
    const updatedTransactions = transactions.map(t =>
      t.id === id ? { ...t, ...updatedTransaction } : t
    );
    setTransactions(updatedTransactions);
    setSuccessMessage('Операция обновлена!');

    // Вызываем событие для обновления бюджета
    window.dispatchEvent(new Event('recalculateBudget'));
  }, [transactions]);

  const handleAddCategory = useCallback((newCategory: Category) => {
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    setSuccessMessage(`Категория "${newCategory.name}" добавлена!`);
  }, [categories]);

  const handleDeleteCategory = useCallback((id: number) => {
    const categoryToDelete = categories.find(c => c.id === id);
    if (!categoryToDelete) return;

    const hasTransactions = transactions.some(t => t.category === categoryToDelete.name);
    if (hasTransactions) {
      alert(`Нельзя удалить категорию "${categoryToDelete.name}", так как с ней связаны операции.`);
      return;
    }

    const updatedCategories = categories.filter(c => c.id !== id);
    setCategories(updatedCategories);
    setSuccessMessage(`Категория "${categoryToDelete.name}" удалена!`);
  }, [categories, transactions]);

  const handleResetFilters = useCallback(() => {
    setFilters({
      dateFilter: 'all',
      dateRange: { start: null, end: null },
      categoryIds: [],
      minAmount: null,
      maxAmount: null,
      type: 'all',
      searchQuery: '',
    });
  }, []);

  const filterTransactions = useCallback((
    transactions: Transaction[],
    filters: TransactionFilters,
    categories: Category[]
  ): Transaction[] => {
    return transactions.filter(transaction => {
      if (!passesDateFilter(transaction, filters)) return false;
      if (!passesCategoryFilter(transaction, filters, categories)) return false;
      if (!passesAmountFilter(transaction, filters)) return false;
      if (!passesTypeFilter(transaction, filters)) return false;
      if (!passesSearchFilter(transaction, filters)) return false;
      return true;
    });
  }, []);

  const passesDateFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
    if (filters.dateFilter === 'all') return true;
    try {
      const [day, month, year] = transaction.date.split('.');
      const transactionDate = new Date(Number(year), Number(month) - 1, Number(day));
      if (filters.dateRange.start && filters.dateRange.end) {
        const start = new Date(filters.dateRange.start);
        const end = new Date(filters.dateRange.end);
        end.setHours(23, 59, 59, 999);
        return transactionDate >= start && transactionDate <= end;
      }
    } catch (e) {
      console.error('Ошибка парсинга даты:', e);
    }
    return true;
  };

  const passesCategoryFilter = (
    transaction: Transaction,
    filters: TransactionFilters,
    categories: Category[]
  ): boolean => {
    if (filters.categoryIds.length === 0) return true;
    const category = categories.find(c => c.name === transaction.category);
    if (!category) return false;
    return filters.categoryIds.includes(category.id);
  };

  const passesAmountFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
    if (filters.minAmount !== null && transaction.amount < filters.minAmount) return false;
    if (filters.maxAmount !== null && transaction.amount > filters.maxAmount) return false;
    return true;
  };

  const passesTypeFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
    if (filters.type === 'all' || filters.type === '') return true;
    return transaction.type === filters.type;
  };

  const passesSearchFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
    if (!filters.searchQuery.trim()) return true;
    const searchLower = filters.searchQuery.toLowerCase();
    return (
      transaction.description.toLowerCase().includes(searchLower) ||
      transaction.category.toLowerCase().includes(searchLower)
    );
  };

  const filteredTransactions = useMemo(() => {
    return filterTransactions(transactions, filters, categories);
  }, [transactions, filters, categories, filterTransactions]);

  const handleFilterChange = useCallback((newFilters: TransactionFilters) => {
    setFilters(newFilters);
  }, []);

  const handleCloseWarning = useCallback(() => setBudgetWarning(''), []);
  const handleCloseSuccess = useCallback(() => setSuccessMessage(''), []);

  return (
    <Container maxWidth="lg">
      {/* Заголовок */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Операции
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Управляйте доходами и расходами
        </Typography>
      </Box>

      {/* Уведомления */}
      <Snackbar open={!!budgetWarning} autoHideDuration={6000} onClose={handleCloseWarning}>
        <Alert onClose={handleCloseWarning} severity="warning">
          {budgetWarning}
        </Alert>
      </Snackbar>

      <Snackbar open={!!successMessage} autoHideDuration={3000} onClose={handleCloseSuccess}>
        <Alert onClose={handleCloseSuccess} severity="success">
          {successMessage}
        </Alert>
      </Snackbar>

      {/* Форма добавления */}
      <Box sx={{ mb: 4 }}>
        <TransactionForm
          categories={categories}
          onAddTransaction={handleAddTransaction}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
        />
      </Box>

      {/* Фильтры */}
      <Box sx={{ mb: 4 }}>
        <FilterPanel
          categories={categories}
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
        />
      </Box>

      {/* Статистика */}
      <Box sx={{ mb: 4 }}>
        <Statistics
          transactions={filteredTransactions}
          filteredCount={filteredTransactions.length}
          totalCount={transactions.length}
        />
      </Box>

      {/* Список операций */}
      <Box>
        <TransactionList
          transactions={filteredTransactions}
          onDeleteTransaction={handleDeleteTransaction}
          onEditTransaction={handleEditTransaction}
          categories={categories}
        />
      </Box>
    </Container>
  );
}

export default TransactionsPage;