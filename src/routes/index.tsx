import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import HomePage from '../components/Pages/HomePage';
import TransactionsPage from '../components/Pages/TransactionsPage';
import AnalyticsPage from '../components/Pages/AnalyticsPage';
import BudgetPage from '../components/Pages/BudgetPage';
import AccountPage from '../components/Pages/AccountPage';
import NotFoundPage from '../components/Pages/NotFoundPage';
import AuthPage from '../components/Auth/AuthPage';
import ProtectedRoute from '../components/Auth/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'transactions',
        element: <TransactionsPage />,
      },
      {
        path: 'analytics',
        element: <AnalyticsPage />,
      },
      {
        path: 'budget',
        element: <BudgetPage />,
      },
      {
        path: 'account',
        element: <AccountPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);