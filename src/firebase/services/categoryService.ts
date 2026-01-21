import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where
} from 'firebase/firestore';
import { db } from '../config';

export interface Category {
  id: string;
  name: string;
  color: string;
  type: 'доход' | 'расход';
  icon: string;
  userId: string;
  isDefault?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const categoryService = {
  async getCategories(userId: string): Promise<Category[]> {
    try {
      const categoriesRef = collection(db, 'categories');
      const q = query(
        categoriesRef,
        where('userId', 'in', [userId, 'system']) // И системные, и пользовательские
      );

      const querySnapshot = await getDocs(q);
      const categories: Category[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        categories.push({
          id: doc.id,
          name: data.name,
          color: data.color,
          type: data.type,
          icon: data.icon,
          userId: data.userId,
          isDefault: data.isDefault || false,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });

      return categories;
    } catch (error) {
      console.error('Error getting categories:', error);
      throw error;
    }
  },

  async addCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>, userId: string): Promise<string> {
    try {
      const categoriesRef = collection(db, 'categories');

      const docRef = await addDoc(categoriesRef, {
        ...category,
        userId,
        isDefault: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      return docRef.id;
    } catch (error) {
      console.error('Error adding category:', error);
      throw error;
    }
  },

  async updateCategory(id: string, updates: Partial<Category>, userId: string): Promise<void> {
    try {
      const categoryRef = doc(db, 'categories', id);

      const docSnap = await getDoc(categoryRef);
      if (!docSnap.exists()) {
        throw new Error('Category not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId && data.userId !== 'system') {
        throw new Error('Unauthorized');
      }

      await updateDoc(categoryRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  },

  async deleteCategory(id: string, userId: string): Promise<void> {
    try {
      const categoryRef = doc(db, 'categories', id);

      const docSnap = await getDoc(categoryRef);
      if (!docSnap.exists()) {
        throw new Error('Category not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      if (data.isDefault) {
        throw new Error('Cannot delete default category');
      }

      await deleteDoc(categoryRef);
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  },

  async initializeDefaultCategories(userId: string): Promise<void> {
    try {
      const defaultCategories = [
        { name: "Зарплата", color: "#4CAF50", type: "доход" as const, icon: "AttachMoneyIcon" },
        { name: "Фриланс", color: "#8BC34A", type: "доход" as const, icon: "WorkIcon" },
        { name: "Инвестиции", color: "#009688", type: "доход" as const, icon: "AccountBalanceIcon" },
        { name: "Подарки", color: "#E91E63", type: "доход" as const, icon: "CardGiftcardIcon" },
        { name: "Продукты", color: "#FF5722", type: "расход" as const, icon: "LocalGroceryStoreIcon" },
        { name: "Транспорт", color: "#2196F3", type: "расход" as const, icon: "DirectionsCarIcon" },
        { name: "Развлечения", color: "#9C27B0", type: "расход" as const, icon: "SportsEsportsIcon" },
        { name: "Кафе", color: "#FF9800", type: "расход" as const, icon: "RestaurantIcon" },
        { name: "Одежда", color: "#795548", type: "расход" as const, icon: "ShoppingBagIcon" },
        { name: "Жилье", color: "#3F51B5", type: "расход" as const, icon: "HomeIcon" },
      ];

      const existingCategories = await this.getCategories(userId);
      const existingNames = existingCategories.map(c => c.name.toLowerCase());

      for (const category of defaultCategories) {
        if (!existingNames.includes(category.name.toLowerCase())) {
          await this.addCategory({
            ...category,
            userId: 'system',
            isDefault: true
          }, 'system');
        }
      }
    } catch (error) {
      console.error('Error initializing default categories:', error);
    }
  }
};