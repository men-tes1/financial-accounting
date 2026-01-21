import { Box, Paper, Typography } from '@mui/material';

interface Transaction {
  id: number;
  type: 'доход' | 'расход';
  category: string;
  amount: number;
  description: string;
  date: string;
}

interface StatisticsProps {
  transactions: Transaction[];
  filteredCount?: number;
  totalCount?: number;
}

function Statistics({ transactions, filteredCount, totalCount }: StatisticsProps) {
  const totalIncome = transactions
    .filter(t => t.type === 'доход')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'расход')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const incomeCount = transactions.filter(t => t.type === 'доход').length;
  const expenseCount = transactions.filter(t => t.type === 'расход').length;

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      {/* Доходы */}
      <Paper elevation={2} sx={{ p: 3, flex: 1, minWidth: 250, borderRadius: 3 }}>
        <Typography color="success.main" variant="h5" fontWeight="bold">
          +{totalIncome.toFixed(2)} ₽
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Доходы
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {incomeCount} операций • {((incomeCount / (filteredCount || transactions.length)) * 100 || 0).toFixed(0)}%
        </Typography>
      </Paper>

      {/* Расходы */}
      <Paper elevation={2} sx={{ p: 3, flex: 1, minWidth: 250, borderRadius: 3 }}>
        <Typography color="error.main" variant="h5" fontWeight="bold">
          -{totalExpense.toFixed(2)} ₽
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Расходы
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {expenseCount} операций • {((expenseCount / (filteredCount || transactions.length)) * 100 || 0).toFixed(0)}%
        </Typography>
      </Paper>

      {/* Баланс */}
      <Paper elevation={2} sx={{ p: 3, flex: 1, minWidth: 250, borderRadius: 3 }}>
        <Typography
          variant="h5"
          color={balance >= 0 ? "success.main" : "error.main"}
          fontWeight="bold"
        >
          {balance >= 0 ? '+' : ''}{balance.toFixed(2)} ₽
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Баланс
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {filteredCount || transactions.length} операций
          {totalCount && filteredCount !== totalCount && ` (из ${totalCount} всего)`}
        </Typography>
      </Paper>
    </Box>
  );
}

export default Statistics;