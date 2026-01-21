import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, CssBaseline } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ru } from 'date-fns/locale';

import VerticalNav from '../Layout/VerticalNav';
import MobileNav from '../Layout/MobileNav';
import Header from '../Layout/Header';

import { ThemeProvider } from '../../contexts/ThemeContext';
import { BudgetProvider } from '../../contexts/BudgetContext';
import { FirebaseProvider } from '../../contexts/FirebaseContext';

function Layout() {
  const [activePage, setActivePage] = React.useState(() => {
    return localStorage.getItem('activePage') || 'home';
  });

  const handlePageChange = (pageId: string) => {
    setActivePage(pageId);
    localStorage.setItem('activePage', pageId);
  };

  return (
    <ThemeProvider>
      <FirebaseProvider>
        <BudgetProvider>
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
            <CssBaseline />
            <Box sx={{
              display: 'flex',
              minHeight: '100vh',
              bgcolor: 'background.default'
            }}>
              <VerticalNav activePage={activePage} onPageChange={handlePageChange} />

              <Box sx={{
                flexGrow: 1,
                ml: { xs: 0, md: '280px' },
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                pb: { xs: 7, md: 0 }
              }}>

                <Header />
                <Container
                  maxWidth="lg"
                  sx={{
                    width: '100%',
                    pt: { xs: 2, md: 4 },
                    px: { xs: 2, md: 3 },
                    flexGrow: 1
                  }}
                >
                  <Outlet />
                </Container>
              </Box>

              <MobileNav activePage={activePage} onPageChange={handlePageChange} />
            </Box>
          </LocalizationProvider>
        </BudgetProvider>
      </FirebaseProvider>
    </ThemeProvider>
  );
}

export default Layout;