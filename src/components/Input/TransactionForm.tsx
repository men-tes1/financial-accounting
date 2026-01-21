// components/Input/TransactionForm.tsx
import { useState, useEffect } from 'react';
import {
  Box, Button, TextField, Select, MenuItem,
  Paper, Typography, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Grid, IconButton, Chip, InputAdornment,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CategoryIcon from '@mui/icons-material/Category';
import DeleteIcon from '@mui/icons-material/Delete';
import { getIconByName } from '../Categories/categoriesData';
import { useBudget } from '../../contexts/BudgetContext';

import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HomeIcon from '@mui/icons-material/Home';
import FlightIcon from '@mui/icons-material/Flight';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SavingsIcon from '@mui/icons-material/Savings';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

interface TransactionFormProps {
  categories: Category[];
  onAddTransaction: (transaction: any) => void;
  onAddCategory: (category: Category) => void;
  onDeleteCategory: (id: number) => void;
}

function TransactionForm({
                           categories,
                           onAddTransaction,
                           onAddCategory,
                           onDeleteCategory
                         }: TransactionFormProps) {
  const [type, setType] = useState<'доход' | 'расход'>('доход');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [amountError, setAmountError] = useState('');
  const [budgetWarning, setBudgetWarning] = useState('');

  const [openCategoryDialog, setOpenCategoryDialog] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#4361ee');
  const [newCategoryType, setNewCategoryType] = useState<'доход' | 'расход'>('расход');
  const [newCategoryIcon, setNewCategoryIcon] = useState('AttachMoneyIcon');

  const [deleteCategoryDialog, setDeleteCategoryDialog] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

  const { checkBudget } = useBudget();

  useEffect(() => {
    setSelectedCategory('');
    setBudgetWarning('');
  }, [type]);

  useEffect(() => {
    if (type === 'расход' && selectedCategory && amount && !amountError) {
      const amountValue = parseFloat(amount);
      if (!isNaN(amountValue) && amountValue > 0) {
        const budgetCheck = checkBudget(selectedCategory, amountValue);
        if (!budgetCheck.allowed) {
          setBudgetWarning(budgetCheck.message);
        } else {
          setBudgetWarning('');
        }
      }
    } else {
      setBudgetWarning('');
    }
  }, [type, selectedCategory, amount, amountError, checkBudget]);

  const validateAmount = (value: string): string => {
    if (!value.trim()) return 'Введите сумму';
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return 'Сумма должна быть числом';
    if (numValue <= 0) return 'Сумма должна быть больше 0';
    if (numValue > 10000000) return 'Сумма не может превышать 10 000 000';
    return '';
  };

  const colorOptions = [
    '#4361ee', '#7209b7', '#4cc9f0', '#f72585',
    '#f8961e', '#06d6a0', '#3a0ca3', '#560bad',
    '#4895ef', '#9d4edd', '#80ffdb', '#ff99ac',
    '#ffb74d', '#83f7c4', '#3a86ff', '#d90429',
    '#f3722c', '#0cce6b', '#8ac926', '#ff595e'
  ];

  const iconOptions = [
    { name: 'AttachMoneyIcon', component: AttachMoneyIcon },
    { name: 'ShoppingCartIcon', component: ShoppingCartIcon },
    { name: 'DirectionsCarIcon', component: DirectionsCarIcon },
    { name: 'RestaurantIcon', component: RestaurantIcon },
    { name: 'HomeIcon', component: HomeIcon },
    { name: 'FlightIcon', component: FlightIcon },
    { name: 'LocalGroceryStoreIcon', component: LocalGroceryStoreIcon },
    { name: 'CardGiftcardIcon', component: CardGiftcardIcon },
    { name: 'ShoppingBagIcon', component: ShoppingBagIcon },
    { name: 'WorkIcon', component: WorkIcon },
    { name: 'SchoolIcon', component: SchoolIcon },
    { name: 'HealthAndSafetyIcon', component: HealthAndSafetyIcon },
    { name: 'SportsEsportsIcon', component: SportsEsportsIcon },
    { name: 'AccountBalanceIcon', component: AccountBalanceIcon },
    { name: 'SavingsIcon', component: SavingsIcon },
    { name: 'LocalHospitalIcon', component: LocalHospitalIcon },
    { name: 'TheaterComedyIcon', component: TheaterComedyIcon },
    { name: 'FitnessCenterIcon', component: FitnessCenterIcon }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const amountValidation = validateAmount(amount);
    if (amountValidation) {
      setAmountError(amountValidation);
      return;
    }

    if (!selectedCategory) {
      alert('Выберите категорию!');
      return;
    }

    const amountValue = parseFloat(amount);

    if (type === 'расход') {
      const budgetCheck = checkBudget(selectedCategory, amountValue);
      if (!budgetCheck.allowed) {
        const proceed = window.confirm(
          `${budgetCheck.message}\n\nВы уверены, что хотите добавить эту операцию?`
        );
        if (!proceed) return;
      }
    }

    const newTransaction = {
      id: Date.now(),
      type,
      category: selectedCategory,
      amount: amountValue,
      description,
      currency: 'RUB',
      currencySymbol: '₽',
      date: new Date().toLocaleDateString('ru-RU')
    };

    onAddTransaction(newTransaction);
    setAmount('');
    setDescription('');
    setSelectedCategory('');
    setAmountError('');
    setBudgetWarning('');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount(value);
    setAmountError(validateAmount(value));
  };

  const handleAddNewCategory = () => {
    if (!newCategoryName.trim()) {
      alert('Введите название категории!');
      return;
    }

    const categoryExists = categories.some(
      cat => cat.name.toLowerCase() === newCategoryName.trim().toLowerCase()
    );

    if (categoryExists) {
      alert('Такая категория уже существует!');
      return;
    }

    const newCategory: Category = {
      id: Date.now(),
      name: newCategoryName.trim(),
      color: newCategoryColor,
      type: newCategoryType,
      icon: newCategoryIcon
    };

    onAddCategory(newCategory);
    setSelectedCategory(newCategory.name);
    setNewCategoryName('');
    setNewCategoryColor('#4361ee');
    setNewCategoryIcon('AttachMoneyIcon');
    setOpenCategoryDialog(false);
  };

  const handleDeleteCategoryClick = (category: Category, e: React.MouseEvent) => {
    e.stopPropagation();
    setCategoryToDelete(category);
    setDeleteCategoryDialog(true);
  };

  const handleConfirmDeleteCategory = () => {
    if (categoryToDelete) {
      onDeleteCategory(categoryToDelete.id);
      setDeleteCategoryDialog(false);
      setCategoryToDelete(null);
      if (selectedCategory === categoryToDelete.name) {
        setSelectedCategory('');
      }
    }
  };

  return (
    <>
      <Paper elevation={0} sx={{ p: 4, mb: 3, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" textAlign="center">
          Новая операция
        </Typography>

        {budgetWarning && (
          <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
            {budgetWarning}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid isize={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Тип операции</InputLabel>
                <Select
                  value={type}
                  onChange={(e) => setType(e.target.value as 'доход' | 'расход')}
                  label="Тип операции"
                >
                  <MenuItem value="доход">Доход</MenuItem>
                  <MenuItem value="расход">Расход</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid isize={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Категория</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  label="Категория"
                  required
                >
                  <MenuItem value="">
                    <em>Выберите категорию</em>
                  </MenuItem>
                  {categories
                    .filter(cat => cat.type === type)
                    .map((cat) => {
                      const IconComponent = getIconByName(cat.icon);
                      return (
                        <MenuItem key={cat.id} value={cat.name}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  backgroundColor: cat.color
                                }}
                              />
                              <IconComponent fontSize="small" />
                            </Box>
                            {cat.name}
                            <IconButton
                              size="small"
                              onClick={(e) => handleDeleteCategoryClick(cat, e)}
                              sx={{ ml: 'auto' }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </MenuItem>
                      );
                    })}
                </Select>
              </FormControl>
            </Grid>

            <Grid isize={{ xs: 12}}>
              <Button
                type="button"
                variant="outlined"
                fullWidth
                startIcon={<CategoryIcon />}
                onClick={() => setOpenCategoryDialog(true)}
                sx={{ py: 1.5 }}
              >
                Добавить новую категорию
              </Button>
            </Grid>

            <Grid isize={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <TextField
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  label="Сумма (₽)"
                  required
                  error={!!amountError}
                  helperText={amountError}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">₽</InputAdornment>
                    ),
                    inputProps: {
                      min: 0.01,
                      max: 10000000,
                      step: 0.01
                    }
                  }}
                />
              </FormControl>
            </Grid>

            <Grid isize={{ xs: 12, md: 6 }}>
              <TextField
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                label="Описание"
                fullWidth
              />
            </Grid>

            <Grid isize={{ xs: 12}}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                startIcon={<AddIcon />}
                disabled={!!amountError || !amount || !selectedCategory}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  bgcolor: budgetWarning ? 'warning.main' : 'primary.main',
                  '&:hover': {
                    bgcolor: budgetWarning ? 'warning.dark' : 'primary.dark',
                  }
                }}
              >
                Добавить операцию
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      <Dialog
        open={openCategoryDialog}
        onClose={() => setOpenCategoryDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ textAlign: 'center' }}>
          Новая категория
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Название категории"
            type="text"
            fullWidth
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Тип категории</InputLabel>
            <Select
              value={newCategoryType}
              onChange={(e) => setNewCategoryType(e.target.value as 'доход' | 'расход')}
              label="Тип категории"
            >
              <MenuItem value="доход">Доход</MenuItem>
              <MenuItem value="расход">Расход</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="subtitle2" gutterBottom>
            Выберите иконку:
          </Typography>
          <Grid container spacing={1} sx={{ mb: 3 }}>
            {iconOptions.map((icon) => {
              const IconComponent = icon.component;
              return (
                <Grid item key={icon.name}>
                  <IconButton
                    onClick={() => setNewCategoryIcon(icon.name)}
                    sx={{
                      border: newCategoryIcon === icon.name ? '2px solid #4361ee' : '1px solid #ddd',
                      bgcolor: newCategoryIcon === icon.name ? 'rgba(67, 97, 238, 0.1)' : 'transparent',
                    }}
                  >
                    <IconComponent />
                  </IconButton>
                </Grid>
              );
            })}
          </Grid>

          <Typography variant="subtitle2" gutterBottom>
            Выберите цвет:
          </Typography>
          <Grid container spacing={1} sx={{ mb: 3 }}>
            {colorOptions.map((color) => (
              <Grid item key={color}>
                <Box
                  onClick={() => setNewCategoryColor(color)}
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    bgcolor: color,
                    cursor: 'pointer',
                    border: newCategoryColor === color ? '3px solid #333' : '1px solid #ccc',
                  }}
                />
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="subtitle2" gutterBottom>
              Предпросмотр:
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    bgcolor: newCategoryColor
                  }}
                />
                {(() => {
                  const IconComponent = getIconByName(newCategoryIcon);
                  return <IconComponent />;
                })()}
              </Box>
              <Typography variant="h6">
                {newCategoryName || 'Название категории'}
              </Typography>
              <Chip
                label={newCategoryType === 'доход' ? 'Доход' : 'Расход'}
                color={newCategoryType === 'доход' ? 'success' : 'error'}
                size="small"
              />
            </Box>
          </Paper>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button
            onClick={() => setOpenCategoryDialog(false)}
            sx={{ borderRadius: 2 }}
          >
            Отмена
          </Button>
          <Button
            onClick={handleAddNewCategory}
            variant="contained"
            disabled={!newCategoryName.trim()}
            sx={{ borderRadius: 2 }}
          >
            Добавить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={deleteCategoryDialog}
        onClose={() => setDeleteCategoryDialog(false)}
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ textAlign: 'center' }}>
          Удалить категорию?
        </DialogTitle>
        <DialogContent>
          {categoryToDelete && (
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      bgcolor: categoryToDelete.color
                    }}
                  />
                  {(() => {
                    const IconComponent = getIconByName(categoryToDelete.icon);
                    return <IconComponent />;
                  })()}
                </Box>
                <Typography variant="h5">
                  {categoryToDelete.name}
                </Typography>
              </Box>
              <Typography color="text.secondary">
                Вы уверены, что хотите удалить эту категорию?
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', p: 3, pt: 0 }}>
          <Button
            onClick={() => setDeleteCategoryDialog(false)}
            sx={{ borderRadius: 2 }}
          >
            Отмена
          </Button>
          <Button
            onClick={handleConfirmDeleteCategory}
            color="error"
            variant="contained"
            sx={{ borderRadius: 2 }}
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TransactionForm;