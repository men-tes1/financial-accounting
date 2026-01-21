import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HomeIcon from '@mui/icons-material/Home';
import FlightIcon from '@mui/icons-material/Flight';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';

export interface Category {
  id: number;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
}

export const categoriesData: Category[] = [
  { id: 1, name: "Зарплата", color: "#4CAF50", type: "доход", icon: "AttachMoneyIcon" },
  { id: 2, name: "Фриланс", color: "#8BC34A", type: "доход", icon: "WorkIcon" },
  { id: 3, name: "Инвестиции", color: "#009688", type: "доход", icon: "AccountBalanceIcon" },
  { id: 4, name: "Подарки", color: "#E91E63", type: "доход", icon: "CardGiftcardIcon" },
  { id: 5, name: "Премия", color: "#00BCD4", type: "доход", icon: "CurrencyExchangeIcon" },

  { id: 6, name: "Продукты", color: "#FF5722", type: "расход", icon: "LocalGroceryStoreIcon" },
  { id: 7, name: "Транспорт", color: "#2196F3", type: "расход", icon: "DirectionsCarIcon" },
  { id: 8, name: "Развлечения", color: "#9C27B0", type: "расход", icon: "SportsEsportsIcon" },
  { id: 9, name: "Кафе", color: "#FF9800", type: "расход", icon: "RestaurantIcon" },
  { id: 10, name: "Одежда", color: "#795548", type: "расход", icon: "ShoppingBagIcon" },
  { id: 11, name: "Жилье", color: "#3F51B5", type: "расход", icon: "HomeIcon" },
  { id: 12, name: "Путешествия", color: "#FF4081", type: "расход", icon: "FlightIcon" },
  { id: 13, name: "Образование", color: "#673AB7", type: "расход", icon: "SchoolIcon" },
  { id: 14, name: "Здоровье", color: "#F44336", type: "расход", icon: "HealthAndSafetyIcon" }
];

export const getIconByName = (iconName: string) => {
  const icons: { [key: string]: React.ComponentType } = {
    AttachMoneyIcon,
    ShoppingCartIcon,
    DirectionsCarIcon,
    RestaurantIcon,
    HomeIcon,
    FlightIcon,
    LocalGroceryStoreIcon,
    CardGiftcardIcon,
    ShoppingBagIcon,
    WorkIcon,
    SchoolIcon,
    HealthAndSafetyIcon,
    SportsEsportsIcon,
    AccountBalanceIcon,
    CurrencyExchangeIcon
  };

  return icons[iconName] || AttachMoneyIcon;
};

export const getCategoriesByType = (type: 'доход' | 'расход' | ''): Category[] => {
  if (!type) return categoriesData;
  return categoriesData.filter(cat => cat.type === type);
};

export const getIncomeCategories = (): Category[] => {
  return categoriesData.filter(cat => cat.type === 'доход');
};

export const getExpenseCategories = (): Category[] => {
  return categoriesData.filter(cat => cat.type === 'расход');
};