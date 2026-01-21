import { useState } from 'react'
import {
  Box, Button, TextField, Select, MenuItem,
  Paper, Typography, IconButton, Container,
  Chip
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import CategoryIcon from '@mui/icons-material/Category'

function Input() {
  const [transactions, setTransactions] = useState([])

  const [type, setType] = useState('доход')

  const [category, setCategory] = useState('')

  const [amount, setAmount] = useState('')

  const [description, setDescription] = useState('')

  const [categories, setCategories] = useState([
    { id: 1, name: "Зарплата", color: "#4CAF50" },
    { id: 2, name: "Продукты", color: "#FF5722" },
    { id: 3, name: "Транспорт", color: "#2196F3" }
  ])

  const [newCategoryName, setNewCategoryName] = useState('')

  const addTransaction = (e) => {
    e.preventDefault()
    if (!amount || !category) return

    const newTransaction = {
      id: Date.now(),
      type,
      category,
      amount: parseFloat(amount),
      description,
      date: new Date().toLocaleDateString('ru-RU') // Текущая дата
    }
    setTransactions([newTransaction, ...transactions])

    setAmount('')
    setDescription('')
    setCategory('')
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const addNewCategory = () => {
    if (!newCategoryName.trim()) return

    const categoryExists = categories.some(
      cat => cat.name.toLowerCase() === newCategoryName.trim().toLowerCase()
    )

    if (categoryExists) {
      alert('Такая категория уже существует!')
      return
    }

    const newCategory = {
      id: Date.now(),
      name: newCategoryName.trim(),
      color: "#" + Math.floor(Math.random()*16777215).toString(16) // Случайный цвет
    }

    setCategories([...categories, newCategory])

    setCategory(newCategory.name)

    setNewCategoryName('')
  }

  const totalIncome = transactions
    .filter(t => t.type === 'доход')      // Берем только доходы
    .reduce((sum, t) => sum + t.amount, 0) // Суммируем их

  const totalExpense = transactions
    .filter(t => t.type === 'расход')     // Берем только расходы
    .reduce((sum, t) => sum + t.amount, 0) // Суммируем их

  const balance = totalIncome - totalExpense

  const groupedTransactions = {}

  transactions.forEach(transaction => {
    const cat = transaction.category || 'Без категории'

    if (!groupedTransactions[cat]) {
      groupedTransactions[cat] = []
    }

    groupedTransactions[cat].push(transaction)
  })

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Учет личных финансов
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Добавить операцию
        </Typography>

        <Box component="form" onSubmit={addTransaction}>
          <Select
            value={type}
            onChange={(e) => setType(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          >
            <MenuItem value="доход">Доход</MenuItem>
            <MenuItem value="расход">Расход</MenuItem>
          </Select>

          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
            displayEmpty
            required
          >
            <MenuItem value="" disabled>
              Выберите категорию
            </MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.name}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: cat.color
                    }}
                  />
                  {cat.name}
                </Box>
              </MenuItem>
            ))}
          </Select>

          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <TextField
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              label="Новая категория"
              fullWidth
              placeholder="Введите название новой категории"
            />
            <Button
              type="button"
              variant="outlined"
              onClick={addNewCategory}
              startIcon={<AddIcon />}
            >
              Добавить
            </Button>
          </Box>

          <TextField
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            label="Сумма"
            fullWidth
            required
            sx={{ mb: 2 }}
          />

          <TextField
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            label="Описание (необязательно)"
            fullWidth
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            startIcon={<AddIcon />}
          >
            Добавить операцию
          </Button>
        </Box>
      </Paper>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Paper elevation={2} sx={{ p: 2, flex: 1, textAlign: 'center' }}>
          <Typography color="success.main" variant="h6">
            +{totalIncome.toFixed(2)} ₽
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Доходы
          </Typography>
        </Paper>

        <Paper elevation={2} sx={{ p: 2, flex: 1, textAlign: 'center' }}>
          <Typography color="error.main" variant="h6">
            -{totalExpense.toFixed(2)} ₽
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Расходы
          </Typography>
        </Paper>

        <Paper elevation={2} sx={{ p: 2, flex: 1, textAlign: 'center' }}>
          <Typography
            variant="h6"
            color={balance >= 0 ? "success.main" : "error.main"}
          >
            {balance.toFixed(2)} ₽
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Баланс
          </Typography>
        </Paper>
      </Box>

      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CategoryIcon />
          Операции по категориям
        </Typography>

        {transactions.length === 0 ? (
          <Typography color="text.secondary" align="center" py={3}>
            Нет операций
          </Typography>
        ) : (

          <Box>
            {Object.entries(groupedTransactions).map(([categoryName, categoryTransactions]) => {
              const categoryColor = categories.find(c => c.name === categoryName)?.color || '#757575'

              return (
                <Box key={categoryName} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Chip
                      label={categoryName}
                      sx={{
                        backgroundColor: categoryColor,
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Всего операций: {categoryTransactions.length}
                    </Typography>
                  </Box>

                  {categoryTransactions.map(t => (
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
                        borderColor: t.type === 'доход' ? 'success.main' : 'error.main'
                      }}
                    >


                      <Box>
                        <Typography variant="subtitle1">
                          {t.description || 'Без описания'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {t.date} • {t.type === 'доход' ? 'Доход' : 'Расход'}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography
                          variant="h6"
                          color={t.type === 'доход' ? 'success.main' : 'error.main'}
                        >
                          {t.type === 'доход' ? '+' : '-'}{t.amount.toFixed(2)} ₽
                        </Typography>

                        <IconButton
                          onClick={() => deleteTransaction(t.id)}
                          color="error"
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              )
            })}
          </Box>
        )}
      </Paper>

      <Paper elevation={3} sx={{ p: 2, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Все категории ({categories.length})
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.name}
              sx={{
                backgroundColor: cat.color,
                color: 'white',
                fontWeight: 'bold'
              }}
            />
          ))}
        </Box>
      </Paper>
    </Container>
  )
}

export default Input