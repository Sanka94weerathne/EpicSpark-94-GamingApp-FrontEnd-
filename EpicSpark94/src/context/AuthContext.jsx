import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [hasWonServiceGame, setHasWonServiceGame] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('epicspark_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      // Mock loading initial balance from DB
      setBalance(parsedUser.balance || 0);
      setHasWonServiceGame(parsedUser.hasWonServiceGame || false);
    }
  }, []);

  const login = (email, password) => {
    // Mock login logic
    const mockUser = { id: 1, email, name: email.split('@')[0], balance: 50, hasWonServiceGame: false };
    setUser(mockUser);
    setBalance(50);
    setHasWonServiceGame(false);
    localStorage.setItem('epicspark_user', JSON.stringify(mockUser));
  };

  const register = (email, password) => {
    // Mock register logic
    const mockUser = { id: Date.now(), email, name: email.split('@')[0], balance: 50, hasWonServiceGame: false };
    setUser(mockUser);
    setBalance(50);
    setHasWonServiceGame(false);
    localStorage.setItem('epicspark_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setBalance(0);
    setHasWonServiceGame(false);
    localStorage.removeItem('epicspark_user');
  };

  const updateBalance = (amount) => {
    setBalance((prev) => prev + amount);
    if (user) {
      const updatedUser = { ...user, balance: balance + amount };
      setUser(updatedUser);
      localStorage.setItem('epicspark_user', JSON.stringify(updatedUser));
    }
  };

  const unlockGamesPage = () => {
    setHasWonServiceGame(true);
    if (user) {
      const updatedUser = { ...user, hasWonServiceGame: true };
      setUser(updatedUser);
      localStorage.setItem('epicspark_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      balance,
      hasWonServiceGame,
      login,
      register,
      logout,
      updateBalance,
      unlockGamesPage
    }}>
      {children}
    </AuthContext.Provider>
  );
}
