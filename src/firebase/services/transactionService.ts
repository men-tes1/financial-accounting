import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  getDoc,
  DocumentData
} from 'firebase/firestore';
import { db } from '../config';
import { Transaction } from '../../components/Pages/TransactionsPage';

interface FirebaseTransaction {
  userId: string;
  type: 'доход' | 'расход';
  category: string;
  amount: number;
  description: string;
  date: string;
  currency: string;
  currencySymbol: string;
  timestamp: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

const toFirebaseTransaction = (
  transaction: Transaction,
  userId: string
): Omit<FirebaseTransaction, 'createdAt' | 'updatedAt'> => {
  return {
    userId,
    type: transaction.type,
    category: transaction.category,
    amount: transaction.amount,
    description: transaction.description,
    date: transaction.date,
    currency: transaction.currency || 'RUB',
    currencySymbol: transaction.currencySymbol || '₽',
    timestamp: Timestamp.fromDate(new Date(transaction.timestamp))
  };
};

const fromFirebaseTransaction = (
  docId: string,
  data: DocumentData
): Transaction => {
  return {
    id: docId,
    type: data.type,
    category: data.category,
    amount: data.amount,
    description: data.description,
    date: data.date,
    currency: data.currency || 'RUB',
    currencySymbol: data.currencySymbol || '₽',
    timestamp: data.timestamp?.toDate().getTime() || Date.now()
  };
};

export const transactionService = {
  // Получить все транзакции пользователя
  async getTransactions(userId: string): Promise<Transaction[]> {
    try {
      const transactionsRef = collection(db, 'transactions');
      const q = query(
        transactionsRef,
        where('userId', '==', userId),
        orderBy('timestamp', 'desc')
      );

      const querySnapshot = await getDocs(q);
      const transactions: Transaction[] = [];

      querySnapshot.forEach((doc) => {
        transactions.push(fromFirebaseTransaction(doc.id, doc.data()));
      });

      return transactions;
    } catch (error) {
      console.error('Error getting transactions:', error);
      throw error;
    }
  },

  // Добавить транзакцию
  async addTransaction(transaction: Transaction, userId: string): Promise<string> {
    try {
      const transactionsRef = collection(db, 'transactions');
      const firebaseTransaction = toFirebaseTransaction(transaction, userId);

      const docRef = await addDoc(transactionsRef, {
        ...firebaseTransaction,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });

      return docRef.id;
    } catch (error) {
      console.error('Error adding transaction:', error);
      throw error;
    }
  },

  async updateTransaction(id: string, updates: Partial<Transaction>, userId: string): Promise<void> {
    try {
      const transactionRef = doc(db, 'transactions', id);

      const docSnap = await getDoc(transactionRef);
      if (!docSnap.exists()) {
        throw new Error('Transaction not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await updateDoc(transactionRef, {
        ...updates,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Error updating transaction:', error);
      throw error;
    }
  },

  async deleteTransaction(id: string, userId: string): Promise<void> {
    try {
      const transactionRef = doc(db, 'transactions', id);

      const docSnap = await getDoc(transactionRef);
      if (!docSnap.exists()) {
        throw new Error('Transaction not found');
      }

      const data = docSnap.data();
      if (data.userId !== userId) {
        throw new Error('Unauthorized');
      }

      await deleteDoc(transactionRef);
    } catch (error) {
      console.error('Error deleting transaction:', error);
      throw error;
    }
  },

  subscribeToTransactions(userId: string, callback: (transactions: Transaction[]) => void) {
    const checkInterval = setInterval(async () => {
      try {
        const transactions = await this.getTransactions(userId);
        callback(transactions);
      } catch (error) {
        console.error('Error in subscription:', error);
      }
    }, 30000); // Проверка каждые 30 секунд

    return () => clearInterval(checkInterval);
  }
};