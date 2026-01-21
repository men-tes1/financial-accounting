import { Transaction } from '../App';
import { TransactionFilters } from '../types/filters';

export const filterTransactions = (
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] => {
  return transactions.filter(transaction => {

    if (!passesDateFilter(transaction, filters)) return false;

    if (!passesCategoryFilter(transaction, filters)) return false;

    if (!passesAmountFilter(transaction, filters)) return false;

    if (!passesTypeFilter(transaction, filters)) return false;

    if (!passesSearchFilter(transaction, filters)) return false;

    return true;
  });
};

const passesDateFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
  if (filters.dateFilter === 'all') return true;

  const transactionDate = new Date(transaction.date.split('.').reverse().join('-'));

  if (filters.dateRange.start && filters.dateRange.end) {
    return transactionDate >= filters.dateRange.start &&
      transactionDate <= filters.dateRange.end;
  }

  return true;
};

const passesCategoryFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
  if (filters.categoryIds.length === 0) return true;

  return true;
};

const passesAmountFilter = (transaction: Transaction, filters: TransactionFilters): boolean => {
  if (filters.minAmount !== null && transaction.amount < filters.minAmount) {
    return false;
  }

  if (filters.maxAmount !== null && transaction.amount > filters.maxAmount) {
    return false;
  }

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

export const getDateRangeByFilter = (filterType: string): { start: Date; end: Date } => {
  const now = new Date();
  let start = new Date();
  let end = new Date();

  switch (filterType) {
    case 'today':
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
      break;
    case 'week':
      const day = now.getDay();
      const diff = now.getDate() - day + (day === 0 ? -6 : 1);
      start = new Date(now.setDate(diff));
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 6, 23, 59, 59);
      break;
    case 'month':
      start = new Date(now.getFullYear(), now.getMonth(), 1);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      break;
    case 'year':
      start = new Date(now.getFullYear(), 0, 1);
      end = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
      break;
    default:
      start = new Date(2000, 0, 1);
      end = new Date(2100, 11, 31, 23, 59, 59);
  }

  return { start, end };
};