import React, { useState } from 'react';
import AdminLayout from './components/AdminLayout';
import LoginPage from './components/LoginPage';
import LandingPage from './components/LandingPage';

type View = 'landing' | 'auth';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('landing');
  };

  const renderAuthFlow = () => {
    return isLoggedIn ? (
      <AdminLayout onLogout={handleLogout} />
    ) : (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess} 
        onBackToHome={() => setView('landing')} 
      />
    );
  }

  return (
    <>
      {view === 'landing' ? (
        <LandingPage onAdminLoginClick={() => setView('auth')} />
      ) : (
        renderAuthFlow()
      )}
    </>
  );
};

export default App;