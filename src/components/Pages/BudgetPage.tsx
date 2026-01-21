import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Refresh as RefreshIcon,
  AttachMoney,
} from '@mui/icons-material';
import { useBudget } from '../../contexts/BudgetContext';

function BudgetPage() {
  const {
    limits,
    addLimit,
    updateLimit,
    deleteLimit,
    recalculateSpent
  } = useBudget();

  const [categories, setCategories] = useState<any[]>([]);
  const [newLimit, setNewLimit] = useState({
    categoryId: '',
    categoryName: '',
    limitAmount: '',
    period: 'monthly' as const,
  });
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingLimit, setEditingLimit] = useState<any>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const savedCategories = localStorage.getItem('categories');
    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories));
      } catch (e) {
        console.error('Ошибка загрузки категорий:', e);
      }
    }
  }, []);

  useEffect(() => {
    recalculateSpent();
  }, []);

  // Обработчик события для обновления
  useEffect(() => {
    const handleRecalculate = () => {
      console.log('Событие recalculateBudget получено');
      recalculateSpent();
    };

    window.addEventListener('recalculateBudget', handleRecalculate);

    return () => {
      window.removeEventListener('recalculateBudget', handleRecalculate);
    };
  }, []); // Пустой массив зависимостей

  const handleAddLimit = () => {
    if (!newLimit.categoryId) {
      setError('Выберите категорию');
      return;
    }

    if (!newLimit.limitAmount || parseFloat(newLimit.limitAmount) <= 0) {
      setError('Введите корректную сумму лимита');
      return;
    }

    const category = categories.find(c => c.id === parseInt(newLimit.categoryId));
    if (!category) {
      setError('Категория не найдена');
      return;
    }

    const existingLimit = limits.find(l => l.categoryId === parseInt(newLimit.categoryId));
    if (existingLimit) {
      setError('Лимит для этой категории уже существует');
      return;
    }

    addLimit({
      categoryId: parseInt(newLimit.categoryId),
      categoryName: category.name,
      limitAmount: parseFloat(newLimit.limitAmount),
      period: newLimit.period,
      isActive: true,
    });

    setNewLimit({
      categoryId: '',
      categoryName: '',
      limitAmount: '',
      period: 'monthly',
    });
    setError('');
    setSuccessMessage('Лимит успешно добавлен!');

    setTimeout(() => {
      recalculateSpent();
    }, 100);
  };

  const handleDeleteLimit = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот лимит?')) {
      deleteLimit(id);
      setSuccessMessage('Лимит удален!');

      setTimeout(() => {
        recalculateSpent();
      }, 100);
    }
  };

  const handleEditLimit = (limit: any) => {
    setEditingLimit({...limit});
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingLimit) {
      updateLimit(editingLimit.id, editingLimit);
      setEditDialogOpen(false);
      setEditingLimit(null);
      setSuccessMessage('Лимит обновлен!');

      setTimeout(() => {
        recalculateSpent();
      }, 100);
    }
  };

  const handleRefresh = () => {
    recalculateSpent();
    setSuccessMessage('Данные обновлены!');
  };

  const getProgressColor = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage > 100) return 'error';
    if (percentage > 80) return 'warning';
    return 'success';
  };

  const getAvailableCategories = () => {
    return categories
      .filter(c => c.type === 'расход')
      .filter(c => !limits.some(l => l.categoryId === c.id));
  };

  const totalLimit = limits.reduce((sum, l) => sum + l.limitAmount, 0);
  const totalSpent = limits.reduce((sum, l) => sum + l.currentSpent, 0);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Управление бюджетом
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Настройте лимиты расходов по категориям
      </Typography>

      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage('')}
      >
        <Alert severity="success" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>

      <Paper elevation={3} sx={{ p: 2, mb: 4, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            Лимиты бюджета
          </Typography>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleRefresh}
          >
            Обновить данные
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Всего лимитов
              </Typography>
              <Typography variant="h3" fontWeight="bold">
                {limits.length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                активных категорий
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Общий лимит
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" color="primary">
                    {totalLimit.toFixed(2)} ₽
                  </Typography>
                </Box>
                <Chip
                  label={`${((totalSpent / totalLimit) * 100 || 0).toFixed(1)}%`}
                  color={totalSpent > totalLimit ? 'error' : 'success'}
                  size="small"
                />
              </Box>
              <Typography variant="caption" color="text.secondary">
                сумма всех лимитов
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Потрачено
              </Typography>
              <Typography variant="h3" fontWeight="bold" color={totalSpent > totalLimit ? 'error' : 'success'}>
                {totalSpent.toFixed(2)} ₽
              </Typography>
              <Typography variant="caption" color="text.secondary">
                из общего лимита
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Остаток
              </Typography>
              <Typography variant="h3" fontWeight="bold" color="info.main">
                {Math.max(0, totalLimit - totalSpent).toFixed(2)} ₽
              </Typography>
              <Typography variant="caption" color="text.secondary">
                доступно для трат
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom>
          Добавить новый лимит
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Категория *</InputLabel>
              <Select
                value={newLimit.categoryId}
                onChange={(e) => {
                  const category = categories.find(c => c.id === parseInt(e.target.value));
                  setNewLimit({
                    ...newLimit,
                    categoryId: e.target.value,
                    categoryName: category?.name || ''
                  });
                  setError('');
                }}
                label="Категория *"
              >
                <MenuItem value="">
                  <em>Выберите категорию</em>
                </MenuItem>
                {getAvailableCategories().map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
              {getAvailableCategories().length === 0 && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                  Все категории расходов уже имеют лимиты
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="number"
              label="Лимит (₽) *"
              value={newLimit.limitAmount}
              onChange={(e) => {
                setNewLimit({...newLimit, limitAmount: e.target.value});
                setError('');
              }}
              InputProps={{
                startAdornment: <AttachMoney sx={{ mr: 1, color: 'action.active' }} />,
                inputProps: { min: 0, step: 0.01 }
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Период *</InputLabel>
              <Select
                value={newLimit.period}
                onChange={(e) => setNewLimit({...newLimit, period: e.target.value as any})}
                label="Период *"
              >
                <MenuItem value="daily">Ежедневно</MenuItem>
                <MenuItem value="weekly">Еженедельно</MenuItem>
                <MenuItem value="monthly">Ежемесячно</MenuItem>
                <MenuItem value="yearly">Ежегодно</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddLimit}
            disabled={!newLimit.categoryId || !newLimit.limitAmount || getAvailableCategories().length === 0}
          >
            Добавить лимит
          </Button>

          <Button
            variant="outlined"
            onClick={() => {
              setNewLimit({
                categoryId: '',
                categoryName: '',
                limitAmount: '',
                period: 'monthly',
              });
              setError('');
            }}
          >
            Очистить
          </Button>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ borderRadius: 3 }}>
        <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            Активные лимиты ({limits.filter(l => l.isActive).length})
          </Typography>
          <Chip
            label={`${limits.filter(l => l.currentSpent > l.limitAmount).length} превышено`}
            color="error"
            size="small"
          />
        </Box>

        {limits.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography color="text.secondary" gutterBottom>
              Лимиты еще не добавлены
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Добавьте первый лимит выше, чтобы начать контролировать расходы
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Категория</TableCell>
                  <TableCell>Период</TableCell>
                  <TableCell align="right">Лимит</TableCell>
                  <TableCell align="right">Потрачено</TableCell>
                  <TableCell>Прогресс</TableCell>
                  <TableCell>Статус</TableCell>
                  <TableCell align="center">Действия</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {limits.map((limit) => {
                  const percentage = (limit.currentSpent / limit.limitAmount) * 100;
                  const isOverBudget = limit.currentSpent > limit.limitAmount;
                  const remaining = limit.limitAmount - limit.currentSpent;

                  return (
                    <TableRow
                      key={limit.id}
                      hover
                      sx={{
                        bgcolor: isOverBudget ? 'error.50' : 'transparent',
                        '&:hover': {
                          bgcolor: isOverBudget ? 'error.100' : 'action.hover',
                        }
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Chip
                            label={limit.categoryName}
                            size="small"
                            sx={{
                              fontWeight: 'bold',
                              bgcolor: isOverBudget ? 'error.main' : 'primary.main',
                              color: 'white'
                            }}
                          />
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">
                          {limit.period === 'daily' && 'День'}
                          {limit.period === 'weekly' && 'Неделя'}
                          {limit.period === 'monthly' && 'Месяц'}
                          {limit.period === 'yearly' && 'Год'}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Typography variant="body1" fontWeight="bold">
                          {limit.limitAmount.toFixed(2)} ₽
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                          <Typography
                            variant="body1"
                            color={isOverBudget ? 'error' : 'text.primary'}
                            fontWeight="medium"
                          >
                            {limit.currentSpent.toFixed(2)} ₽
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            осталось: {Math.max(0, remaining).toFixed(2)} ₽
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ flexGrow: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min(percentage, 100)}
                              color={getProgressColor(limit.currentSpent, limit.limitAmount)}
                              sx={{
                                height: 8,
                                borderRadius: 4,
                                bgcolor: 'action.disabledBackground'
                              }}
                            />
                          </Box>
                          <Typography
                            variant="body2"
                            color={isOverBudget ? 'error' : 'text.secondary'}
                            sx={{ minWidth: 45, fontWeight: isOverBudget ? 'bold' : 'normal' }}
                          >
                            {percentage.toFixed(1)}%
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell>
                        {isOverBudget ? (
                          <Chip
                            icon={<WarningIcon />}
                            label="ПРЕВЫШЕН"
                            color="error"
                            size="small"
                            variant="filled"
                          />
                        ) : percentage > 80 ? (
                          <Chip
                            icon={<WarningIcon />}
                            label="ПОЧТИ ПРЕВЫШЕН"
                            color="warning"
                            size="small"
                          />
                        ) : (
                          <Chip
                            icon={<CheckCircleIcon />}
                            label="В НОРМЕ"
                            color="success"
                            size="small"
                          />
                        )}
                      </TableCell>

                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => handleEditLimit(limit)}
                            color="primary"
                            title="Редактировать"
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteLimit(limit.id)}
                            title="Удалить"
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Редактировать лимит</DialogTitle>
        <DialogContent>
          {editingLimit && (
            <Box sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Сумма лимита (₽)"
                type="number"
                value={editingLimit.limitAmount}
                onChange={(e) => setEditingLimit({
                  ...editingLimit,
                  limitAmount: parseFloat(e.target.value)
                })}
                sx={{ mb: 3 }}
                InputProps={{
                  inputProps: { min: 0, step: 0.01 }
                }}
              />

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Период</InputLabel>
                <Select
                  value={editingLimit.period}
                  onChange={(e) => setEditingLimit({
                    ...editingLimit,
                    period: e.target.value as any
                  })}
                  label="Период"
                >
                  <MenuItem value="daily">Ежедневно</MenuItem>
                  <MenuItem value="weekly">Еженедельно</MenuItem>
                  <MenuItem value="monthly">Ежемесячно</MenuItem>
                  <MenuItem value="yearly">Ежегодно</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Статус</InputLabel>
                <Select
                  value={editingLimit.isActive ? 'active' : 'inactive'}
                  onChange={(e) => setEditingLimit({
                    ...editingLimit,
                    isActive: e.target.value === 'active'
                  })}
                  label="Статус"
                >
                  <MenuItem value="active">Активен</MenuItem>
                  <MenuItem value="inactive">Неактивен</MenuItem>
                </Select>
              </FormControl>

              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="caption" color="text.secondary" display="block">
                  Создан: {new Date(editingLimit.createdAt).toLocaleDateString('ru-RU')}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Потрачено: {editingLimit.currentSpent.toFixed(2)} ₽
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Остаток: {(editingLimit.limitAmount - editingLimit.currentSpent).toFixed(2)} ₽
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Отмена</Button>
          <Button onClick={handleSaveEdit} variant="contained">
            Сохранить
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BudgetPage;