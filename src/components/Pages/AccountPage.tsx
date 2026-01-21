import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Avatar,
  Divider,
  Switch,
  FormControlLabel,
  Alert,
  CardContent,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Save as SaveIcon,
  Edit as EditIcon,
  Cancel as CancelIcon,
  Lock as LockIcon,
  Email as EmailIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Notifications as NotificationsIcon,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  currency: string;
  notifications: {
    email: boolean;
    push: boolean;
    budgetAlerts: boolean;
  };
  joinedDate: string;
}

function AccountPage() {
  const [profile, setProfile] = useState<UserProfile>({
    id: '1',
    name: '',
    email: '',
    phone: '',
    password: '',
    currency: 'RUB',
    notifications: {
      email: true,
      push: true,
      budgetAlerts: true,
    },
    joinedDate: new Date().toISOString(),
  });

  const [isEditing, setIsEditing] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [originalProfile, setOriginalProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        setOriginalProfile(parsedProfile);
      } catch (e) {
        console.error('Ошибка загрузки профиля:', e);
        createDefaultProfile();
      }
    } else {
      createDefaultProfile();
    }
  }, []);

  const createDefaultProfile = () => {
    const defaultProfile: UserProfile = {
      id: Date.now().toString(),
      name: 'Новый пользователь',
      email: '',
      phone: '',
      password: '',
      currency: 'RUB',
      notifications: {
        email: true,
        push: true,
        budgetAlerts: true,
      },
      joinedDate: new Date().toISOString(),
    };

    setProfile(defaultProfile);
    setOriginalProfile(defaultProfile);
    localStorage.setItem('userProfile', JSON.stringify(defaultProfile));
  };

  const handleSaveProfile = () => {
    if (!profile.name.trim()) {
      setErrorMessage('Введите имя');
      return;
    }

    if (!profile.email.trim()) {
      setErrorMessage('Введите email');
      return;
    }

    if (profile.password && profile.password.length < 6) {
      setErrorMessage('Пароль должен быть не менее 6 символов');
      return;
    }

    const profileToSave = {
      ...profile,
      id: profile.id || Date.now().toString(),
      joinedDate: profile.joinedDate || new Date().toISOString(),
    };

    localStorage.setItem('userProfile', JSON.stringify(profileToSave));
    setOriginalProfile(profileToSave);
    setSaveMessage('Профиль успешно сохранен!');
    setErrorMessage('');
    setIsEditing(false);

    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleCancelEdit = () => {
    if (originalProfile) {
      setProfile(originalProfile);
    }
    setIsEditing(false);
    setErrorMessage('');
  };

  const handleChangePassword = () => {
    if (profile.password.length < 6) {
      setErrorMessage('Пароль должен быть не менее 6 символов');
      return;
    }

    setSaveMessage('Пароль успешно изменен!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Мой аккаунт
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Управление профилем и настройками
      </Typography>

      {saveMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {saveMessage}
        </Alert>
      )}

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMessage}
        </Alert>
      )}

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'primary.main',
                  fontSize: 32,
                  fontWeight: 'bold'
                }}
              >
                {getInitials(profile.name)}
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight="bold">
                  {profile.name || 'Анонимный пользователь'}
                </Typography>
                <Typography color="text.secondary">
                  Участник с {new Date(profile.joinedDate).toLocaleDateString('ru-RU')}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 4 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Имя"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Телефон"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  disabled={!isEditing}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon sx={{ color: 'action.active' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  select
                  fullWidth
                  label="Основная валюта"
                  value={profile.currency}
                  onChange={(e) => setProfile({...profile, currency: e.target.value})}
                  disabled={!isEditing}
                >
                  <option value="RUB">Рубли (₽)</option>
                  <option value="USD">Доллары ($)</option>
                  <option value="EUR">Евро (€)</option>
                </TextField>
              </Grid>

              {isEditing && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Новый пароль"
                    type={showPassword ? "text" : "password"}
                    value={profile.password}
                    onChange={(e) => setProfile({...profile, password: e.target.value})}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: 'action.active' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    helperText="Оставьте пустым, если не хотите менять пароль"
                  />
                </Grid>
              )}
            </Grid>

            <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
              {!isEditing ? (
                <Button
                  variant="contained"
                  onClick={() => setIsEditing(true)}
                  startIcon={<EditIcon />}
                >
                  Редактировать профиль
                </Button>
              ) : (
                <>
                  <Button
                    variant="contained"
                    onClick={handleSaveProfile}
                    startIcon={<SaveIcon />}
                  >
                    Сохранить
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleCancelEdit}
                    startIcon={<CancelIcon />}
                  >
                    Отмена
                  </Button>
                </>
              )}
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <NotificationsIcon />
              Уведомления
            </Typography>

            <FormControlLabel
              control={
                <Switch
                  checked={profile.notifications.email}
                  onChange={(e) => setProfile({
                    ...profile,
                    notifications: {...profile.notifications, email: e.target.checked}
                  })}
                  disabled={!isEditing}
                />
              }
              label="Email уведомления"
              sx={{ display: 'block', mb: 1 }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={profile.notifications.push}
                  onChange={(e) => setProfile({
                    ...profile,
                    notifications: {...profile.notifications, push: e.target.checked}
                  })}
                  disabled={!isEditing}
                />
              }
              label="Push уведомления"
              sx={{ display: 'block', mb: 1 }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={profile.notifications.budgetAlerts}
                  onChange={(e) => setProfile({
                    ...profile,
                    notifications: {...profile.notifications, budgetAlerts: e.target.checked}
                  })}
                  disabled={!isEditing}
                />
              }
              label="Оповещения о бюджете"
              sx={{ display: 'block' }}
            />
          </Paper>

          <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LockIcon />
              Безопасность
            </Typography>

            <Button
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              onClick={handleChangePassword}
              disabled={!profile.password.trim()}
            >
              Сменить пароль
            </Button>

            <Button
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              disabled
            >
              Двухфакторная аутентификация
              <Typography variant="caption" sx={{ ml: 1, color: 'text.secondary' }}>
                (скоро)
              </Typography>
            </Button>

            <Button
              variant="outlined"
              color="error"
              fullWidth
              disabled
            >
              Удалить аккаунт
              <Typography variant="caption" sx={{ ml: 1, color: 'text.secondary' }}>
                (скоро)
              </Typography>
            </Button>
          </Paper>

          <Paper elevation={3} sx={{ p: 3, borderRadius: 3, mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Статистика профиля
            </Typography>

            <CardContent sx={{ p: 0 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Дата регистрации:
              </Typography>
              <Typography variant="body1" gutterBottom>
                {new Date(profile.joinedDate).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </Typography>

              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mt: 2 }}>
                Основная валюта:
              </Typography>
              <Typography variant="body1" gutterBottom>
                {profile.currency === 'RUB' ? 'Рубли (₽)' :
                  profile.currency === 'USD' ? 'Доллары ($)' :
                    profile.currency === 'EUR' ? 'Евро (€)' : profile.currency}
              </Typography>

              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mt: 2 }}>
                Статус профиля:
              </Typography>
              <Typography variant="body1" color="success.main">
                Активен ✓
              </Typography>
            </CardContent>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default AccountPage;