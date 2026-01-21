import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import { Home as HomeIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 4,
            maxWidth: 500,
            width: '100%',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h1"
            component="div"
            sx={{
              fontSize: '6rem',
              fontWeight: 'bold',
              color: 'primary.main',
              mb: 2,
            }}
          >
            404
          </Typography>

          <Typography variant="h4" gutterBottom fontWeight="bold">
            Страница не найдена
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            К сожалению, запрашиваемая вами страница не существует.
            Возможно, она была перемещена или удалена.
          </Typography>

          <Button
            component={Link}
            to="/"
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1.5,
            }}
          >
            На главную
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}

export default NotFoundPage;