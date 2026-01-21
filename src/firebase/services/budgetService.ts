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

export interface BudgetLimit {
  id: string;
  userId: string;
  categoryId: string;
  categoryName: string;
  limitAmount: number;
  currentSpent: number;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const budgetService = {
  async getLimits(userId: string): Promise<BudgetLimit[]> {
    try {
      const limitsRef = collection(db, 'budgetLimits');
      const q = query(limitsRef, where('userId', '==', userId));

      const querySnapshot = await getDocs(q);
      const limits: BudgetLimit[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        limits.push({
          id: doc.id,
          userId: data.userId,
          categoryId: data.categoryId,
          categoryName: data.categoryName,
          limitAmount: data.limitAmount,
          currentSpent: data.currentSpent || 0,
          period: data.period,
          isActive: data.isActive !== false,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });

      return limits;
    } catch (error) {
      console.error('Error getting budget limits:', error);
      throw error;
    }
  },

  async addLimit(limit: Omit<BudgetLimit, 'id' | 'createdAt' | 'updatedAt'>, userId: string): Promise<string> {
    try {
      const limitsRef = collection(db, 'budgetLimits');

      const docRef = await addDoc(limitsRef, {
        ...limit,
        userId,
        currentSpent: 0,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      return docRef.id;
    } catch (error) {
      console.error('Error adding budget limit:', error);
      throw error;
    }
  },

  async updateLimit(id: string, updates: Partial<BudgetLimit>, userId: string): Promise<void> {
    try {
      const limitRef = doc(db, 'budgetLimits', id);

      const docSnap = await getDoc(limitRef);
      if (!docSnap.exists()) {
        throw new Error('Budget limit not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await updateDoc(limitRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating budget limit:', error);
      throw error;
    }
  },

  async deleteLimit(id: string, userId: string): Promise<void> {
    try {
      const limitRef = doc(db, 'budgetLimits', id);

      const docSnap = await getDoc(limitRef);
      if (!docSnap.exists()) {
        throw new Error('Budget limit not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await deleteDoc(limitRef);
    } catch (error) {
      console.error('Error deleting budget limit:', error);
      throw error;
    }
  },

  async updateSpentAmount(limitId: string, spent: number, userId: string): Promise<void> {
    try {
      const limitRef = doc(db, 'budgetLimits', limitId);

      // Проверяем, принадлежит ли лимит пользователю
      const docSnap = await getDoc(limitRef);
      if (!docSnap.exists()) {
        throw new Error('Budget limit not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await updateDoc(limitRef, {
        currentSpent: spent,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating spent amount:', error);
      throw error;
    }
  }
};