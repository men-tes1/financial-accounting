import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Collapse,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  Button,
  Grid,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ru } from 'date-fns/locale';
import { getIconByName } from '../Categories/categoriesData';

interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

interface TransactionFiltersProps {
  categories: Category[];
  filters: {
    dateFilter: 'all' | 'today' | 'week' | 'month' | 'year' | 'custom';
    dateRange: { start: Date | null; end: Date | null };
    categoryIds: number[];
    minAmount: number | null;
    maxAmount: number | null;
    type: 'all' | 'доход' | 'расход' | '';
    searchQuery: string;
  };
  onFilterChange: (filters: any) => void;
  onResetFilters: () => void;
}

const FilterPanel = ({
                       categories,
                       filters,
                       onFilterChange,
                       onResetFilters
                     }: TransactionFiltersProps) => {
  const [expanded, setExpanded] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    date: false,
    category: false,
    amount: false,
    other: false,
  });

  const dateFilterOptions = [
    { value: 'all', label: 'Все время' },
    { value: 'today', label: 'Сегодня' },
    { value: 'week', label: 'Эта неделя' },
    { value: 'month', label: 'Этот месяц' },
    { value: 'year', label: 'Этот год' },
    { value: 'custom', label: 'Произвольный период' },
  ];

  const handleDateFilterChange = (value: string) => {
    const now = new Date();
    let start: Date | null = null;
    let end: Date | null = null;

    switch (value) {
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
    }

    onFilterChange({
      ...filters,
      dateFilter: value,
      dateRange: { start, end },
    });
  };

  const handleCategoryToggle = (categoryId: number) => {
    const newCategoryIds = filters.categoryIds.includes(categoryId)
      ? filters.categoryIds.filter(id => id !== categoryId)
      : [...filters.categoryIds, categoryId];

    onFilterChange({ ...filters, categoryIds: newCategoryIds });
  };

  const handleAmountChange = (field: 'minAmount' | 'maxAmount', value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    onFilterChange({ ...filters, [field]: numValue });
  };

  const handleTypeChange = (value: string) => {
    onFilterChange({ ...filters, type: value as any });
  };

  const handleSearchChange = (value: string) => {
    onFilterChange({ ...filters, searchQuery: value });
  };

  const getSelectedCategoriesCount = () => {
    return filters.categoryIds.length;
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.dateFilter !== 'all') count++;
    if (filters.categoryIds.length > 0) count++;
    if (filters.minAmount !== null) count++;
    if (filters.maxAmount !== null) count++;
    if (filters.type !== 'all') count++;
    if (filters.searchQuery.trim() !== '') count++;
    return count;
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
      <Paper elevation={2} sx={{ mb: 3, overflow: 'hidden' }}>
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(!expanded)}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterListIcon />
            <Typography variant="h6">
              Фильтры
            </Typography>
            {getActiveFiltersCount() > 0 && (
              <Chip
                label={getActiveFiltersCount()}
                size="small"
                sx={{ ml: 1, color: 'primary.main', bgcolor: 'white' }}
              />
            )}
          </Box>
          <IconButton
            size="small"
            sx={{ color: 'primary.contrastText' }}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          >
            <ExpandMoreIcon sx={{ transform: expanded ? 'rotate(180deg)' : 'none' }} />
          </IconButton>
        </Box>

        <Collapse in={expanded}>
          <Box sx={{ p: 2 }}>
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Поиск по описанию..."
                value={filters.searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: filters.searchQuery && (
                    <IconButton
                      size="small"
                      onClick={() => handleSearchChange('')}
                    >
                      <ClearIcon />
                    </IconButton>
                  ),
                }}
              />
            </Box>
            <Accordion
              expanded={expandedSections.date}
              onChange={() => toggleSection('date')}
              sx={{ mb: 1 }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DateRangeIcon />
                  <Typography>Дата</Typography>
                  {filters.dateFilter !== 'all' && (
                    <Chip
                      label={dateFilterOptions.find(opt => opt.value === filters.dateFilter)?.label}
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Период</InputLabel>
                  <Select
                    value={filters.dateFilter}
                    onChange={(e) => handleDateFilterChange(e.target.value)}
                    label="Период"
                  >
                    {dateFilterOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {filters.dateFilter === 'custom' && (
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <DatePicker
                        label="С"
                        value={filters.dateRange.start}
                        onChange={(date) => onFilterChange({
                          ...filters,
                          dateRange: { ...filters.dateRange, start: date }
                        })}
                        slotProps={{ textField: { fullWidth: true } }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <DatePicker
                        label="По"
                        value={filters.dateRange.end}
                        onChange={(date) => onFilterChange({
                          ...filters,
                          dateRange: { ...filters.dateRange, end: date }
                        })}
                        slotProps={{ textField: { fullWidth: true } }}
                      />
                    </Grid>
                  </Grid>
                )}
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedSections.category}
              onChange={() => toggleSection('category')}
              sx={{ mb: 1 }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FilterListIcon />
                  <Typography>Категории</Typography>
                  {getSelectedCategoriesCount() > 0 && (
                    <Chip label={getSelectedCategoriesCount()} size="small" sx={{ ml: 1 }} />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {categories.map((category) => {
                    const IconComponent = getIconByName(category.icon);
                    const isSelected = filters.categoryIds.includes(category.id);

                    return (
                      <Chip
                        key={category.id}
                        label={category.name}
                        icon={<IconComponent />}
                        onClick={() => handleCategoryToggle(category.id)}
                        sx={{
                          bgcolor: isSelected ? category.color : 'action.selected',
                          color: isSelected ? 'white' : 'text.primary',
                          border: isSelected ? 'none' : `1px solid ${category.color}80`,
                          '&:hover': {
                            bgcolor: isSelected ? `${category.color}CC` : 'action.hover',
                          },
                        }}
                        size="small"
                      />
                    );
                  })}
                </Box>
                <Button
                  size="small"
                  onClick={() => onFilterChange({ ...filters, categoryIds: [] })}
                  sx={{ mt: 1 }}
                >
                  Сбросить выбор
                </Button>
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedSections.amount}
              onChange={() => toggleSection('amount')}
              sx={{ mb: 1 }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AttachMoneyIcon />
                  <Typography>Сумма</Typography>
                  {(filters.minAmount !== null || filters.maxAmount !== null) && (
                    <Chip
                      label="Активно"
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="От, ₽"
                      type="number"
                      value={filters.minAmount || ''}
                      onChange={(e) => handleAmountChange('minAmount', e.target.value)}
                      InputProps={{
                        inputProps: { min: 0, step: 0.01 }
                      }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="До, ₽"
                      type="number"
                      value={filters.maxAmount || ''}
                      onChange={(e) => handleAmountChange('maxAmount', e.target.value)}
                      InputProps={{
                        inputProps: { min: 0, step: 0.01 }
                      }}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedSections.other}
              onChange={() => toggleSection('other')}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Другие фильтры</Typography>
                {filters.type !== 'all' && (
                  <Chip
                    label={filters.type === 'доход' ? 'Доходы' : 'Расходы'}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                )}
              </AccordionSummary>
              <AccordionDetails>
                <FormControl fullWidth>
                  <InputLabel>Тип операции</InputLabel>
                  <Select
                    value={filters.type}
                    onChange={(e) => handleTypeChange(e.target.value)}
                    label="Тип операции"
                  >
                    <MenuItem value="all">Все</MenuItem>
                    <MenuItem value="доход">Доходы</MenuItem>
                    <MenuItem value="расход">Расходы</MenuItem>
                  </Select>
                </FormControl>
              </AccordionDetails>
            </Accordion>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
              <Button
                variant="outlined"
                startIcon={<ClearIcon />}
                onClick={onResetFilters}
                disabled={getActiveFiltersCount() === 0}
                fullWidth
              >
                Сбросить все
              </Button>
              <Button
                variant="contained"
                onClick={() => setExpanded(false)}
                fullWidth
              >
                Применить
              </Button>
            </Box>
          </Box>
        </Collapse>
      </Paper>
    </LocalizationProvider>
  );
};

export default FilterPanel;