import React, { useState } from 'react';
import { Box, Container, Tabs, Tab, Paper, Typography } from '@mui/material';
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
// Удалите импорт ResetPasswordForm
// import ResetPasswordForm from "./ResetPasswordForm";
import { useFirebase } from "../../contexts/FirebaseContext";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const { user } = useFirebase();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setIsResetPassword(false);
  };

  const handleResetPassword = () => {
    setIsResetPassword(true);
  };

  const handleBackToLogin = () => {
    setIsResetPassword(false);
    setActiveTab(0);
  };

  if (user) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="h4" gutterBottom>
            Вы уже авторизованы
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Перенаправляем на главную страницу...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        py: 4
      }}>
        <Paper
          elevation={3}
          sx={{
            width: '100%',
            maxWidth: 500,
            borderRadius: 3,
            overflow: 'hidden'
          }}
        >
          <Box sx={{
            bgcolor: 'primary.main',
            color: 'white',
            p: 3,
            textAlign: 'center'
          }}>
            <Typography variant="h4" fontWeight="bold">
              Финансовый менеджер
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Учет личных финансов
            </Typography>
          </Box>

          {/* Если нужно восстановление пароля - оставьте эту логику */}
          {isResetPassword ? (
            <Box sx={{ p: 4 }}>
              {/* <ResetPasswordForm onBackToLogin={handleBackToLogin} /> */}
              <Typography variant="body1" align="center" color="text.secondary">
                Функция восстановления пароля временно недоступна
              </Typography>
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Typography
                  component="button"
                  onClick={handleBackToLogin}
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'underline',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}
                >
                  Вернуться к входу
                </Typography>
              </Box>
            </Box>
          ) : (
            <>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{ borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab label="Вход" />
                <Tab label="Регистрация" />
              </Tabs>

              <Box sx={{ p: 4 }}>
                {activeTab === 0 ? (
                  <LoginForm onResetPassword={handleResetPassword} />
                ) : (
                  <RegisterForm />
                )}
              </Box>
            </>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default AuthPage;