// components/ThemeToggle/ThemeToggle.tsx
import { IconButton, Tooltip } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <Tooltip title={themeMode === 'light' ? 'Включить темную тему' : 'Включить светлую тему'}>
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        sx={{
          ml: 1,
          transition: 'transform 0.3s',
          '&:hover': {
            transform: 'rotate(15deg)',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
          },
        }}
        aria-label="Переключить тему"
      >
        {themeMode === 'light' ? (
          <Brightness4Icon sx={{ color: '#ff9800' }} />
        ) : (
          <Brightness7Icon sx={{ color: '#ffeb3b' }} />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;