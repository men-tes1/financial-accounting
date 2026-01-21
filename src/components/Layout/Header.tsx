import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        mb: 3,
        backgroundImage: 'none',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              textDecoration: 'none',
              color: 'inherit'
            }}
          >
            <AccountBalanceWalletIcon sx={{ fontSize: 30 }} />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              Учет личных финансов
            </Typography>
          </Box>

          <ThemeToggle />
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;