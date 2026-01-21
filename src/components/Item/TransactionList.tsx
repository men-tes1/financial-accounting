import { useState } from 'react'
import {
  Box, Paper, Typography, IconButton,
  Dialog, DialogTitle, DialogContent,
  DialogActions, Button, DialogContentText,
  FormControl, InputLabel, Select, MenuItem,
  Grid, TextField
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { getIconByName } from '../Categories/categoriesData'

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
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import SavingsIcon from '@mui/icons-material/Savings';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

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

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
  onEditTransaction: (id: number, updatedTransaction: Partial<Transaction>) => void;
  categories: Category[];
}

function TransactionList({
                           transactions,
                           onDeleteTransaction,
                           onEditTransaction,
                           categories
                         }: TransactionListProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState<number | null>(null)
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null)

  const [editType, setEditType] = useState<'доход' | 'расход'>('доход')
  const [editAmount, setEditAmount] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editCategoryColor, setEditCategoryColor] = useState('#3f51b5')
  const [editCategoryIcon, setEditCategoryIcon] = useState('AttachMoneyIcon')

  const colorOptions = [
    '#3f51b5', '#4CAF50', '#FF5722', '#2196F3',
    '#9C27B0', '#FF9800', '#E91E63', '#00BCD4',
    '#8BC34A', '#FFC107', '#795548', '#607D8B',
    '#FF5252', '#FF4081', '#7C4DFF', '#448AFF',
    '#18FFFF', '#64FFDA', '#69F0AE', '#B2FF59'
  ]

  const iconOptions = [
    { name: 'AttachMoneyIcon', component: AttachMoneyIcon, label: '💰' },
    { name: 'ShoppingCartIcon', component: ShoppingCartIcon, label: '🛒' },
    { name: 'DirectionsCarIcon', component: DirectionsCarIcon, label: '🚗' },
    { name: 'RestaurantIcon', component: RestaurantIcon, label: '🍴' },
    { name: 'HomeIcon', component: HomeIcon, label: '🏠' },
    { name: 'FlightIcon', component: FlightIcon, label: '✈️' },
    { name: 'LocalGroceryStoreIcon', component: LocalGroceryStoreIcon, label: '🛍️' },
    { name: 'CardGiftcardIcon', component: CardGiftcardIcon, label: '🎁' },
    { name: 'ShoppingBagIcon', component: ShoppingBagIcon, label: '👜' },
    { name: 'WorkIcon', component: WorkIcon, label: '💼' },
    { name: 'SchoolIcon', component: SchoolIcon, label: '🎓' },
    { name: 'HealthAndSafetyIcon', component: HealthAndSafetyIcon, label: '🏥' },
    { name: 'SportsEsportsIcon', component: SportsEsportsIcon, label: '🎮' },
    { name: 'AccountBalanceIcon', component: AccountBalanceIcon, label: '🏦' },
    { name: 'CurrencyExchangeIcon', component: CurrencyExchangeIcon, label: '💱' },
    { name: 'SavingsIcon', component: SavingsIcon, label: '💰' },
    { name: 'LocalHospitalIcon', component: LocalHospitalIcon, label: '🏥' },
    { name: 'TheaterComedyIcon', component: TheaterComedyIcon, label: '🎭' },
    { name: 'FitnessCenterIcon', component: FitnessCenterIcon, label: '💪' }
  ]

  const filteredCategories = categories.filter(cat => cat.type === editType)

  const handleDeleteClick = (id: number) => {
    setTransactionToDelete(id)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = () => {
    if (transactionToDelete !== null) {
      onDeleteTransaction(transactionToDelete)
      setDeleteDialogOpen(false)
      setTransactionToDelete(null)
    }
  }

  const handleEditClick = (transaction: Transaction) => {
    setTransactionToEdit(transaction)
    setEditType(transaction.type)
    setEditAmount(transaction.amount.toString())
    setEditDescription(transaction.description)
    setEditCategory(transaction.category)

    const categoryObj = categories.find(c => c.name === transaction.category)
    if (categoryObj) {
      setEditCategoryColor(categoryObj.color)
      setEditCategoryIcon(categoryObj.icon)
    } else {

      setEditCategoryColor('#3f51b5')
      setEditCategoryIcon('AttachMoneyIcon')
    }

    setEditDialogOpen(true)
  }

  const handleSaveEdit = () => {
    if (!editAmount) {
      alert('Введите сумму!')
      return
    }

    if (!editCategory) {
      alert('Выберите категорию!')
      return
    }

    if (transactionToEdit) {
      const updatedTransaction = {
        ...transactionToEdit,
        type: editType,
        amount: parseFloat(editAmount),
        description: editDescription,
        category: editCategory
      }

      onEditTransaction(transactionToEdit.id, updatedTransaction)
      setEditDialogOpen(false)
      setTransactionToEdit(null)
    }
  }

  const handleTypeChange = (newType: 'доход' | 'расход') => {
    setEditType(newType)
    setEditCategory('') // Сбрасываем выбор категории при смене типа
    setEditCategoryColor('#3f51b5') // Сбрасываем цвет
    setEditCategoryIcon('AttachMoneyIcon') // Сбрасываем иконку
  }

  const handleCategoryChange = (categoryName: string) => {
    setEditCategory(categoryName)

    const categoryObj = categories.find(c => c.name === categoryName)
    if (categoryObj) {
      setEditCategoryColor(categoryObj.color)
      setEditCategoryIcon(categoryObj.icon)
    } else {
      setEditCategoryColor('#3f51b5')
      setEditCategoryIcon('AttachMoneyIcon')
    }
  }

  if (transactions.length === 0) {
    return (
      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          История операций
        </Typography>
        <Typography color="text.secondary" align="center" py={3}>
          Нет операций
        </Typography>
      </Paper>
    )
  }

  return (
    <>
      <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          История операций ({transactions.length})
        </Typography>

        <Box>
          {transactions.map((t) => {
            const categoryObj = categories.find(c => c.name === t.category)
            const categoryColor = categoryObj?.color || '#757575'
            const IconComponent = categoryObj ? getIconByName(categoryObj.icon) : AttachMoneyIcon

            return (
              <Paper
                key={t.id}
                elevation={1}
                sx={{
                  p: 2,
                  mb: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderLeft: 4,
                  borderColor: t.type === 'доход' ? 'success.main' : 'error.main',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 3
                  }
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          backgroundColor: categoryColor,
                          border: '1px solid rgba(0,0,0,0.1)'
                        }}
                      />
                      <IconComponent
                        fontSize="small"
                        sx={{
                          color: categoryColor,
                          transition: 'transform 0.2s',
                          '&:hover': {
                            transform: 'scale(1.2)'
                          }
                        }}
                      />
                      <Typography variant="subtitle1" fontWeight="medium">
                        {t.category}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {t.date} • {t.type === 'доход' ? 'Доход' : 'Расход'}
                    {t.description && ` • ${t.description}`}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography
                    variant="h6"
                    color={t.type === 'доход' ? 'success.main' : 'error.main'}
                    fontWeight="bold"
                  >
                    {t.type === 'доход' ? '+' : '-'}{t.amount.toFixed(2)} ₽
                  </Typography>

                  <IconButton
                    onClick={() => handleEditClick(t)}
                    color="primary"
                    size="small"
                    sx={{
                      ml: 1,
                      '&:hover': {
                        backgroundColor: 'rgba(25, 118, 210, 0.1)'
                      }
                    }}
                    title="Редактировать операцию"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    onClick={() => handleDeleteClick(t.id)}
                    color="error"
                    size="small"
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(211, 47, 47, 0.1)'
                      }
                    }}
                    title="Удалить операцию"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Paper>
            )
          })}
        </Box>
      </Paper>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Удалить операцию?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Вы уверены, что хотите удалить эту операцию?
            <br />
            <br />
            {transactionToDelete && (
              <>
                <strong>Тип:</strong> {transactions.find(t => t.id === transactionToDelete)?.type === 'доход' ? 'Доход' : 'Расход'}
                <br />
                <strong>Категория:</strong> {transactions.find(t => t.id === transactionToDelete)?.category}
                <br />
                <strong>Сумма:</strong> {transactions.find(t => t.id === transactionToDelete)?.amount.toFixed(2)} ₽
                <br />
                <strong>Дата:</strong> {transactions.find(t => t.id === transactionToDelete)?.date}
                <br />
                <strong>Описание:</strong> {transactions.find(t => t.id === transactionToDelete)?.description || 'Без описания'}
              </>
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Отмена
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Редактировать операцию</DialogTitle>
        <DialogContent>
          {transactionToEdit && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Дата создания: {transactionToEdit.date}
              </Typography>

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Тип операции</InputLabel>
                <Select
                  value={editType}
                  onChange={(e) => handleTypeChange(e.target.value as 'доход' | 'расход')}
                  label="Тип операции"
                >
                  <MenuItem value="доход">Доход</MenuItem>
                  <MenuItem value="расход">Расход</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Категория</InputLabel>
                <Select
                  value={editCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  label="Категория"
                  required
                >
                  <MenuItem value="">
                    <em>Выберите категорию</em>
                  </MenuItem>
                  {filteredCategories.map((cat) => {
                    const IconComponent = getIconByName(cat.icon)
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
                        </Box>
                      </MenuItem>
                    )
                  })}
                </Select>
              </FormControl>

              <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Настройка отображения категории:
                </Typography>

                <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mt: 1 }}>
                  Выберите иконку:
                </Typography>
                <Grid container spacing={1} sx={{ mb: 2 }}>
                  {iconOptions.map((icon) => {
                    const IconComponent = icon.component
                    return (
                      <Grid item key={icon.name}>
                        <IconButton
                          onClick={() => setEditCategoryIcon(icon.name)}
                          sx={{
                            border: editCategoryIcon === icon.name ? '2px solid #3f51b5' : '1px solid #ddd',
                            backgroundColor: editCategoryIcon === icon.name ? 'rgba(63, 81, 181, 0.1)' : 'transparent',
                            '&:hover': {
                              backgroundColor: 'rgba(0, 0, 0, 0.04)'
                            }
                          }}
                          size="small"
                          title={icon.label}
                        >
                          <IconComponent fontSize="small" />
                        </IconButton>
                      </Grid>
                    )
                  })}
                </Grid>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Выберите цвет:
                </Typography>
                <Grid container spacing={1}>
                  {colorOptions.map((color) => (
                    <Grid item key={color}>
                      <Box
                        onClick={() => setEditCategoryColor(color)}
                        sx={{
                          width: 25,
                          height: 25,
                          borderRadius: '4px',
                          backgroundColor: color,
                          cursor: 'pointer',
                          border: editCategoryColor === color ? '3px solid #333' : '1px solid #ccc',
                          '&:hover': {
                            transform: 'scale(1.1)'
                          }
                        }}
                        title={color}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <TextField
                label="Сумма (₽)"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                type="number"
                fullWidth
                sx={{ mb: 3 }}
                InputProps={{
                  endAdornment: '₽',
                  inputProps: {
                    min: 0.01,
                    max: 10000000,
                    step: 0.01
                  }
                }}
              />

              <TextField
                label="Описание"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                fullWidth
                multiline
                rows={2}
                sx={{ mb: 2 }}
              />

              <Paper variant="outlined" sx={{ p: 2, backgroundColor: '#f9f9f9' }}>
                <Typography variant="subtitle2" gutterBottom color="text.secondary">
                  Предпросмотр операции:
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        backgroundColor: editCategoryColor,
                        border: '1px solid rgba(0,0,0,0.1)'
                      }}
                    />
                    {(() => {
                      const IconComponent = getIconByName(editCategoryIcon)
                      return <IconComponent fontSize="small" sx={{ color: editCategoryColor }} />
                    })()}
                    <Typography variant="body2" fontWeight="medium">
                      {editCategory || 'Категория'}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body1"
                    color={editType === 'доход' ? 'success.main' : 'error.main'}
                    fontWeight="bold"
                  >
                    {editType === 'доход' ? '+' : '-'}
                    {editAmount ? parseFloat(editAmount).toFixed(2) : '0.00'} ₽
                  </Typography>
                </Box>
                {editDescription && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    Описание: {editDescription}
                  </Typography>
                )}
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                  Тип: {editType === 'доход' ? 'Доход' : 'Расход'}
                </Typography>
              </Paper>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>
            Отмена
          </Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            disabled={!editAmount || !editCategory}
          >
            Сохранить изменения
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default TransactionList