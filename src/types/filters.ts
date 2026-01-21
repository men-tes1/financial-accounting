export type DateFilterType = 'all' | 'today' | 'week' | 'month' | 'year' | 'custom';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface TransactionFilters {
  dateFilter: DateFilterType;
  dateRange: DateRange;
  categoryIds: number[];
  minAmount: number | null;
  maxAmount: number | null;
  type: 'all' | 'доход' | 'расход' | '';
  searchQuery: string;
}