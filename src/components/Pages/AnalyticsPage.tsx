import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Container,
} from '@mui/material';
import {
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  Timeline,
  AttachMoney,
} from '@mui/icons-material';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { getIconByName } from '../Categories/categoriesData';

interface Transaction {
  id: number;
  type: 'доход' | 'расход';
  category: string;
  amount: number;
  description: string;
  date: string;
}

interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

interface AnalyticsData {
  category: string;
  value: number;
  percentage: number;
  color: string;
  count: number;
}

function AnalyticsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year' | 'all'>('month');
  const [chartType, setChartType] = useState<'pie' | 'bar' | 'line'>('pie');
  const [dataType, setDataType] = useState<'expenses' | 'income' | 'all'>('expenses');

  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedCategories = localStorage.getItem('categories');

    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch (e) {
        console.error('Ошибка загрузки транзакций:', e);
      }
    }

    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories));
      } catch (e) {
        console.error('Ошибка загрузки категорий:', e);
      }
    }
  }, []);

  const filteredTransactions = useMemo(() => {
    if (timeRange === 'all') return transactions;

    const now = new Date();
    let startDate = new Date();

    switch (timeRange) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    return transactions.filter(t => {
      try {
        const [day, month, year] = t.date.split('.');
        const transactionDate = new Date(Number(year), Number(month) - 1, Number(day));
        return transactionDate >= startDate;
      } catch (e) {
        return false;
      }
    });
  }, [transactions, timeRange]);

  const analyticsData = useMemo(() => {
    // Фильтруем по типу данных
    let filtered = filteredTransactions;
    if (dataType === 'expenses') {
      filtered = filtered.filter(t => t.type === 'расход');
    } else if (dataType === 'income') {
      filtered = filtered.filter(t => t.type === 'доход');
    }

    const categoryMap = new Map<string, { value: number; count: number; color: string }>();

    filtered.forEach(t => {
      const category = categories.find(c => c.name === t.category);
      const current = categoryMap.get(t.category) || { value: 0, count: 0, color: category?.color || '#4361ee' };
      categoryMap.set(t.category, {
        value: current.value + t.amount,
        count: current.count + 1,
        color: category?.color || current.color,
      });
    });

    const result: AnalyticsData[] = [];
    let total = 0;

    categoryMap.forEach((data, category) => {
      result.push({
        category,
        value: data.value,
        count: data.count,
        color: data.color,
        percentage: 0,
      });
      total += data.value;
    });

    result.forEach(item => {
      item.percentage = total > 0 ? (item.value / total) * 100 : 0;
    });

    return result.sort((a, b) => b.value - a.value);
  }, [filteredTransactions, categories, dataType]);

  const timeSeriesData = useMemo(() => {
    const monthlyData: { [key: string]: { доходы: number; расходы: number } } = {};

    filteredTransactions.forEach(t => {
      const [day, month, year] = t.date.split('.');
      const monthKey = `${year}-${month.padStart(2, '0')}`;

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { доходы: 0, расходы: 0 };
      }

      if (t.type === 'доход') {
        monthlyData[monthKey].доходы += t.amount;
      } else {
        monthlyData[monthKey].расходы += t.amount;
      }
    });

    return Object.entries(monthlyData)
      .map(([month, data]) => ({
        month: month.split('-').reverse().join('.'),
        доходы: data.доходы,
        расходы: data.расходы,
        баланс: data.доходы - data.расходы,
      }))
      .sort((a, b) => {
        const [aMonth, aYear] = a.month.split('.').map(Number);
        const [bMonth, bYear] = b.month.split('.').map(Number);
        return aYear - bYear || aMonth - bMonth;
      });
  }, [filteredTransactions]);

  const totalStats = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === 'доход')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = filteredTransactions
      .filter(t => t.type === 'расход')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    const avgTransaction = filteredTransactions.length > 0
      ? (income + expense) / filteredTransactions.length
      : 0;

    return { income, expense, balance, avgTransaction };
  }, [filteredTransactions]);

  const handleExportData = () => {
    const dataStr = JSON.stringify({
      analyticsData,
      timeSeriesData,
      totalStats,
      generatedAt: new Date().toISOString(),
    }, null, 2);

    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find(c => c.name === categoryName);
    return category ? getIconByName(category.icon) : AttachMoney;
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Аналитика финансов
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Визуализация ваших доходов и расходов
        </Typography>
      </Box>

      <Paper elevation={0} sx={{ p: 3, mb: 4, border: '1px solid', borderColor: 'divider' }}>
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3
        }}>
          <FormControl fullWidth>
            <InputLabel>Период анализа</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              label="Период анализа"
            >
              <MenuItem value="week">Неделя</MenuItem>
              <MenuItem value="month">Месяц</MenuItem>
              <MenuItem value="year">Год</MenuItem>
              <MenuItem value="all">Всё время</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Тип данных</InputLabel>
            <Select
              value={dataType}
              onChange={(e) => setDataType(e.target.value as any)}
              label="Тип данных"
            >
              <MenuItem value="expenses">Расходы</MenuItem>
              <MenuItem value="income">Доходы</MenuItem>
              <MenuItem value="all">Все операции</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" fontWeight="medium">
              Тип графика:
            </Typography>
            <ToggleButtonGroup
              value={chartType}
              exclusive
              onChange={(e, newType) => newType && setChartType(newType)}
              aria-label="тип графика"
            >
              <ToggleButton value="pie" aria-label="круговая диаграмма">
                <PieChartIcon />
              </ToggleButton>
              <ToggleButton value="bar" aria-label="столбчатая диаграмма">
                <BarChartIcon />
              </ToggleButton>
              <ToggleButton value="line" aria-label="линейный график">
                <Timeline />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>
      </Paper>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
        gap: 3,
        mb: 4
      }}>
        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" color="success.main">
              {totalStats.income.toFixed(2)} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Доходы
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" color="error.main">
              {totalStats.expense.toFixed(2)} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Расходы
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Typography
              variant="h4"
              fontWeight="bold"
              color={totalStats.balance >= 0 ? 'success.main' : 'error.main'}
            >
              {totalStats.balance.toFixed(2)} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Баланс
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold">
              {totalStats.avgTransaction.toFixed(2)} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Средняя операция
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: chartType === 'line' ? '1fr' : '2fr 1fr' },
        gap: 3,
        mb: 4
      }}>
        <Paper elevation={0} sx={{
          p: 3,
          minHeight: 500,
          border: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Typography variant="h6" gutterBottom>
            {chartType === 'pie' && 'Распределение по категориям'}
            {chartType === 'bar' && 'Сравнение категорий'}
            {chartType === 'line' && 'Динамика доходов и расходов'}
          </Typography>

          <Box sx={{
            flexGrow: 1,
            height: 400,
            width: '100%',
            minHeight: 400
          }}>
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'pie' ? (
                <RechartsPieChart>
                  <Pie
                    data={analyticsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.category}: ${entry.percentage.toFixed(1)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="category"
                  >
                    {analyticsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => [`${value} ₽`, 'Сумма']} />
                  <Legend />
                </RechartsPieChart>
              ) : chartType === 'bar' ? (
                <RechartsBarChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => [`${value} ₽`, 'Сумма']} />
                  <Legend />
                  <Bar dataKey="value" name="Сумма" fill="#8884d8">
                    {analyticsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              ) : (
                <LineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => [`${value} ₽`, 'Сумма']} />
                  <Legend />
                  <Line type="monotone" dataKey="доходы" stroke="#4CAF50" strokeWidth={2} />
                  <Line type="monotone" dataKey="расходы" stroke="#F44336" strokeWidth={2} />
                  <Line type="monotone" dataKey="баланс" stroke="#2196F3" strokeWidth={2} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </Box>
        </Paper>

        {chartType !== 'line' && (
          <Paper elevation={0} sx={{
            minHeight: 500,
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" gutterBottom>
                Детализация по категориям
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {analyticsData.length} категорий
              </Typography>
            </Box>

            <Box sx={{
              flexGrow: 1,
              overflow: 'auto',
              p: 2
            }}>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Категория</TableCell>
                      <TableCell align="right">Сумма</TableCell>
                      <TableCell align="right">%</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {analyticsData.map((item) => {
                      const IconComponent = getCategoryIcon(item.category);
                      return (
                        <TableRow key={item.category} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  backgroundColor: item.color,
                                }}
                              />
                              <IconComponent sx={{ fontSize: 16, color: item.color }} />
                              <Typography variant="body2">{item.category}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight="medium">
                              {item.value.toFixed(2)} ₽
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {item.count} операций
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                              <Box sx={{ width: 60 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={item.percentage}
                                  sx={{
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: `${item.color}20`,
                                    '& .MuiLinearProgress-bar': {
                                      backgroundColor: item.color,
                                    },
                                  }}
                                />
                              </Box>
                              <Typography variant="body2" fontWeight="medium">
                                {item.percentage.toFixed(1)}%
                              </Typography>
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Paper>
        )}
      </Box>

      <Paper elevation={0} sx={{ p: 4, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" gutterBottom>
          Итоговый отчет
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 3
        }}>
          <Box>
            <Typography variant="subtitle1" gutterBottom fontWeight="medium">
              Основные выводы:
            </Typography>
            <Box component="ul" sx={{ pl: 2, color: 'text.secondary' }}>
              <li>
                <Typography variant="body2">
                  Самые большие расходы: {analyticsData[0]?.category || 'нет данных'}
                  ({analyticsData[0]?.percentage.toFixed(1) || 0}% от общих расходов)
                </Typography>
              </li>
              <li>
                <Typography variant="body2">
                  Всего операций за период: {filteredTransactions.length}
                </Typography>
              </li>
              <li>
                <Typography variant="body2">
                  Средняя операция: {totalStats.avgTransaction.toFixed(2)} ₽
                </Typography>
              </li>
              <li>
                <Typography variant="body2">
                  Баланс за период:
                  <span style={{
                    color: totalStats.balance >= 0 ? '#4CAF50' : '#F44336',
                    fontWeight: 'bold',
                    marginLeft: 8
                  }}>
                    {totalStats.balance >= 0 ? '+' : ''}{totalStats.balance.toFixed(2)} ₽
                  </span>
                </Typography>
              </li>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle1" gutterBottom fontWeight="medium">
              Рекомендации:
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {analyticsData.slice(0, 3).map((item, index) => (
                <Paper key={index} variant="outlined" sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip
                      label={`${index + 1}`}
                      size="small"
                      sx={{ bgcolor: item.color, color: 'white' }}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">
                        {item.category}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.percentage.toFixed(1)}% от общих расходов
                      </Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {item.value.toFixed(2)} ₽
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default AnalyticsPage;