import {
  FormControl, InputLabel, Select, MenuItem,
  Box, Typography} from '@mui/material'
import { getIconByName } from './categoriesData'
import type { Category } from './categoriesData'

interface CategorySelectProps {
  type: 'доход' | 'расход';
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: Category[];
}
function CategorySelect({
                          type,
                          selectedCategory,
                          setSelectedCategory,
                          categories
                        }: CategorySelectProps) {
  const filteredCategories = categories.filter(cat => cat.type === type)

  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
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
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        {type === 'доход'
          ? `Доступно ${filteredCategories.length} категорий доходов`
          : `Доступно ${filteredCategories.length} категорий расходов`}
      </Typography>
    </FormControl>
  );
};

export default CategorySelect
