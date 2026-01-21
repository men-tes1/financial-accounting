import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, FormControl, InputLabel, Select, MenuItem,
  Box, Typography, Grid, IconButton, Chip, Paper
} from '@mui/material'
import { getIconByName } from './categoriesData'

// Импортируем иконки (те же что и в TransactionForm)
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

interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

interface CategoryEditDialogProps {
  open: boolean;
  category: Category | null;
  onClose: () => void;
  onSave: (updatedCategory: Category) => void;
}

const colorOptions = [
  '#3f51b5', '#4CAF50', '#FF5722', '#2196F3',
  '#9C27B0', '#FF9800', '#E91E63', '#00BCD4',
  '#8BC34A', '#FFC107', '#795548', '#607D8B',
  '#FF5252', '#FF4081', '#7C4DFF', '#448AFF',
  '#18FFFF', '#64FFDA', '#69F0AE', '#B2FF59'
]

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
  { name: 'CurrencyExchangeIcon', component: CurrencyExchangeIcon },
  { name: 'SavingsIcon', component: SavingsIcon },
  { name: 'LocalHospitalIcon', component: LocalHospitalIcon },
  { name: 'TheaterComedyIcon', component: TheaterComedyIcon },
  { name: 'FitnessCenterIcon', component: FitnessCenterIcon }
]

function CategoryEditDialog({ open, category, onClose, onSave }: CategoryEditDialogProps) {
  const [editedName, setEditedName] = useState('')
  const [editedColor, setEditedColor] = useState('#3f51b5')
  const [editedType, setEditedType] = useState<'доход' | 'расход'>('доход')
  const [editedIcon, setEditedIcon] = useState('AttachMoneyIcon')

  useState(() => {
    if (category) {
      setEditedName(category.name)
      setEditedColor(category.color)
      setEditedType(category.type)
      setEditedIcon(category.icon)
    }
  })

  const handleSave = () => {
    if (category && editedName.trim()) {
      const updatedCategory: Category = {
        ...category,
        name: editedName.trim(),
        color: editedColor,
        type: editedType,
        icon: editedIcon
      }
      onSave(updatedCategory)
      onClose()
    }
  }

  if (!category) return null

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Редактировать категорию</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Название категории"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Тип категории</InputLabel>
            <Select
              value={editedType}
              onChange={(e) => setEditedType(e.target.value as 'доход' | 'расход')}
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
              const IconComponent = icon.component
              return (
                <Grid item key={icon.name}>
                  <IconButton
                    onClick={() => setEditedIcon(icon.name)}
                    sx={{
                      border: editedIcon === icon.name ? '2px solid #3f51b5' : '1px solid #ddd',
                      backgroundColor: editedIcon === icon.name ? 'rgba(63, 81, 181, 0.1)' : 'transparent',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.04)'
                      }
                    }}
                  >
                    <IconComponent />
                  </IconButton>
                </Grid>
              )
            })}
          </Grid>

          <Typography variant="subtitle2" gutterBottom>
            Выберите цвет:
          </Typography>
          <Grid container spacing={1} sx={{ mb: 3 }}>
            {colorOptions.map((color) => (
              <Grid item key={color}>
                <Box
                  onClick={() => setEditedColor(color)}
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '4px',
                    backgroundColor: color,
                    cursor: 'pointer',
                    border: editedColor === color ? '3px solid #333' : '1px solid #ccc',
                    '&:hover': {
                      transform: 'scale(1.1)'
                    }
                  }}
                />
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Предпросмотр:
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    backgroundColor: editedColor
                  }}
                />
                {(() => {
                  const IconComponent = getIconByName(editedIcon)
                  return <IconComponent />
                })()}
              </Box>
              <Typography>
                {editedName || 'Название категории'}
              </Typography>
              <Chip
                label={editedType === 'доход' ? 'Доход' : 'Расход'}
                size="small"
                color={editedType === 'доход' ? 'success' : 'error'}
                variant="outlined"
              />
            </Box>
          </Paper>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={!editedName.trim()}
        >
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default CategoryEditDialog