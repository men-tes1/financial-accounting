import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  Container,
} from '@mui/material';
import {
  TrendingUp,
  EmojiEvents,
  ShowChart,
  AttachMoney,
  Category as CategoryIcon,
  Add,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [recentCategories, setRecentCategories] = useState<string[]>([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = () => {
      const savedTransactions = localStorage.getItem('transactions');
      if (savedTransactions) {
        try {
          const transactions = JSON.parse(savedTransactions);
          setTotalTransactions(transactions.length);

          const recent = Array.from(
            new Set(transactions.slice(0, 5).map((t: any) => t.category))
          ).slice(0, 3);
          setRecentCategories(recent);

          const income = transactions
            .filter((t: any) => t.type === 'доход')
            .reduce((sum: number, t: any) => sum + t.amount, 0);

          const expense = transactions
            .filter((t: any) => t.type === 'расход')
            .reduce((sum: number, t: any) => sum + t.amount, 0);

          setTotalBalance(income - expense);
        } catch (e) {
          console.error('Ошибка загрузки данных:', e);
        }
      }
    };

    loadData();
  }, []);

  const handleAddTransaction = () => {
    navigate('/transactions');
  };

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <Container maxWidth="lg">
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          mb: 4,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%)',
          color: 'white',
          borderRadius: 3,
        }}
      >
        <Avatar
          sx={{
            width: 80,
            height: 80,
            bgcolor: 'white',
            color: 'primary.main',
            margin: '0 auto 20px',
          }}
        >
          <EmojiEvents sx={{ fontSize: 40 }} />
        </Avatar>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Добро пожаловать!
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
          Контролируйте финансы легко и эффективно
        </Typography>
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForward />}
          onClick={handleAddTransaction}
          sx={{
            mt: 2,
            bgcolor: 'white',
            color: 'primary.main',
            '&:hover': {
              bgcolor: 'grey.100',
            },
          }}
        >
          Начать работу
        </Button>
      </Paper>

      {/* Статистика */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)'
        },
        gap: 3,
        mb: 4
      }}>
        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'success.main', width: 60, height: 60, margin: '0 auto 16px' }}>
              <AttachMoney />
            </Avatar>
            <Typography variant="h4" color={totalBalance >= 0 ? 'success.main' : 'error.main'}>
              {totalBalance.toFixed(2)} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Текущий баланс
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'primary.main', width: 60, height: 60, margin: '0 auto 16px' }}>
              <ShowChart />
            </Avatar>
            <Typography variant="h4">
              {totalTransactions}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Всего операций
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'secondary.main', width: 60, height: 60, margin: '0 auto 16px' }}>
              <TrendingUp />
            </Avatar>
            <Typography variant="h4">
              {recentCategories.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Активные категории
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ height: '100%', textAlign: 'center' }}>
          <CardContent>
            <Avatar sx={{ bgcolor: 'warning.main', width: 60, height: 60, margin: '0 auto 16px' }}>
              <CategoryIcon />
            </Avatar>
            <Button
              variant="contained"
              fullWidth
              startIcon={<Add />}
              onClick={handleAddTransaction}
              sx={{ mt: 1 }}
            >
              Добавить операцию
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Быстрые действия */}
      <Paper elevation={0} sx={{ p: 4, mb: 4, border: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" textAlign="center">
          Быстрый старт
        </Typography>
        <Typography color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
          Выберите действие для начала работы
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 3
        }}>
          {[
            { id: 'transactions', label: 'Добавить операцию', icon: <Add />, color: 'primary' },
            { id: 'analytics', label: 'Аналитика', icon: <ShowChart />, color: 'success' },
            { id: 'budget', label: 'Бюджет', icon: <TrendingUp />, color: 'secondary' },
            { id: 'account', label: 'Профиль', icon: <CategoryIcon />, color: 'warning' },
          ].map((item) => (
            <Card
              key={item.id}
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                }
              }}
              onClick={() => handleNavigate(`/${item.id}`)}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: `${item.color}.main`,
                    width: 60,
                    height: 60,
                    margin: '0 auto 16px'
                  }}
                >
                  {item.icon}
                </Avatar>
                <Typography variant="h6" gutterBottom>
                  {item.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Paper>
    </Container>
  );
}

export default HomePage;