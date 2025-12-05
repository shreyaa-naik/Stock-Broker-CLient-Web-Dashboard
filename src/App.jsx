import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { getUser, saveUser, clearUser } from './utils/userService';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = getUser();
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleLogin = (email) => {
    setIsLoading(true);
    
    // Simulate login delay for better UX
    setTimeout(() => {
      const userData = saveUser(email);
      setUser(userData);
      setIsLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    clearUser();
    setUser(null);
  };

  return (
    <div className="app">
      {!user ? (
        <Login onLogin={handleLogin} isLoading={isLoading} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;

