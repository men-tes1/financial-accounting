import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Typography,
  Avatar,
  Switch,
} from '@mui/material';
import {
  Home as HomeIcon,
  Receipt as ReceiptIcon,
  Analytics as AnalyticsIcon,
  AccountBalanceWallet as BudgetIcon,
  Person as PersonIcon,
  Brightness4,
  Brightness7,
} from '@mui/icons-material';
import { useTheme } from '../../contexts/ThemeContext';
import { Link, useLocation } from 'react-router-dom';

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Главная', icon: <HomeIcon />, path: '/' },
  { id: 'transactions', label: 'Операции', icon: <ReceiptIcon />, path: '/transactions' },
  { id: 'analytics', label: 'Аналитика', icon: <AnalyticsIcon />, path: '/analytics' },
  { id: 'budget', label: 'Бюджет', icon: <BudgetIcon />, path: '/budget' },
  { id: 'account', label: 'Аккаунт', icon: <PersonIcon />, path: '/account' },
];

function VerticalNav() {
  const { themeMode, toggleTheme, isDarkMode } = useTheme();
  const location = useLocation();

  const getActivePage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    return path.slice(1);
  };

  const activePage = getActivePage();

  return (
    <Paper
      elevation={0}
      sx={{
        width: 280,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        borderRight: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      {/* Заголовок */}
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Avatar
          sx={{
            width: 70,
            height: 70,
            bgcolor: 'primary.main',
            color: 'white',
            margin: '0 auto 16px',
            fontSize: 30,
            fontWeight: 'bold',
          }}
        >
          ₽
        </Avatar>
        <Typography variant="h6" fontWeight="bold" color="primary">
          Финансовый менеджер
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Учет и контроль бюджета
        </Typography>
      </Box>

      <Divider sx={{ mx: 2 }} />

      {/* Навигация */}
      <List sx={{ flexGrow: 1, p: 2 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={activePage === item.id}
              sx={{
                borderRadius: 2,
                py: 1.5,
                px: 2,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: activePage === item.id ? 'white' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: activePage === item.id ? 600 : 400,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ mx: 2 }} />

      {/* Нижняя панель с переключателем темы */}
      <Box sx={{ p: 3 }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          borderRadius: 2,
          bgcolor: 'action.hover',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {themeMode === 'dark' ? (
              <Brightness7 sx={{ color: 'warning.main' }} />
            ) : (
              <Brightness4 sx={{ color: 'text.secondary' }} />
            )}
            <Typography variant="body2">
              {themeMode === 'dark' ? 'Темная тема' : 'Светлая тема'}
            </Typography>
          </Box>

          <Switch
            checked={isDarkMode}
            onChange={toggleTheme}
            color="primary"
            size="small"
          />
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block', textAlign: 'center' }}>
          Управляйте финансами эффективно
        </Typography>
      </Box>
    </Paper>
  );
}

export default VerticalNav;