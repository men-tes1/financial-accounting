import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
  type User as FirebaseUser,
  type UserCredential
} from 'firebase/auth';
import { ref, set, get, child } from 'firebase/database';

// Импортируем из нашего конфигурационного файла
import { auth, database } from '../firebase/config';

// Создаем свой тип для совместимости
type User = FirebaseUser;

interface FirebaseContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserCredential>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  saveUserData: (userId: string, data: any) => Promise<void>;
  getUserData: (userId: string) => Promise<any>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within FirebaseProvider');
  }
  return context;
};

interface FirebaseProviderProps {
  children: ReactNode;
}

export const FirebaseProvider = ({ children }: FirebaseProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email: string, password: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Обновляем профиль с именем
    await updateProfile(userCredential.user, {
      displayName: name
    });

    // Сохраняем базовые данные пользователя
    await saveUserData(userCredential.user.uid, {
      email,
      name,
      createdAt: new Date().toISOString(),
      settings: {
        currency: 'RUB',
        theme: 'light'
      }
    });
  };

  const logout = async () => {
    await signOut(auth);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const saveUserData = async (userId: string, data: any) => {
    const userRef = ref(database, `users/${userId}`);
    await set(userRef, data);
  };

  const getUserData = async (userId: string) => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, `users/${userId}`));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    resetPassword,
    saveUserData,
    getUserData
  };

  return (
    <FirebaseContext.Provider value={value}>
      {!loading && children}
    </FirebaseContext.Provider>
  );
};