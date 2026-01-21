import React from 'react';
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  IconButton,
  Box,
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
import { useNavigate, useLocation } from 'react-router-dom';

function MobileNav() {
  const { themeMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const getActivePage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    return path.slice(1);
  };

  const activePage = getActivePage();

  const handleNavigation = (event: React.SyntheticEvent, newValue: string) => {
    if (newValue === 'home') {
      navigate('/');
    } else {
      navigate(`/${newValue}`);
    }
  };

  return (
    <>
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'block', md: 'none' },
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
        elevation={3}
      >
        <BottomNavigation
          value={activePage}
          onChange={handleNavigation}
          showLabels
        >
          <BottomNavigationAction
            label="Главная"
            value="home"
            icon={<HomeIcon />}
          />
          <BottomNavigationAction
            label="Операции"
            value="transactions"
            icon={<ReceiptIcon />}
          />
          <BottomNavigationAction
            label="Аналитика"
            value="analytics"
            icon={<AnalyticsIcon />}
          />
          <BottomNavigationAction
            label="Бюджет"
            value="budget"
            icon={<BudgetIcon />}
          />
          <BottomNavigationAction
            label="Аккаунт"
            value="account"
            icon={<PersonIcon />}
          />
        </BottomNavigation>
      </Paper>

      <Box
        sx={{
          position: 'fixed',
          bottom: 70,
          right: 16,
          zIndex: 1001,
          display: { xs: 'block', md: 'none' },
        }}
      >
        <IconButton
          onClick={toggleTheme}
          sx={{
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            boxShadow: 3,
          }}
          size="large"
        >
          {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
      </Box>
    </>
  );
}

export default MobileNav;