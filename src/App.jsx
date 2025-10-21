import { useState } from 'react';
import './App.css'
import Home from './pages/home';
import Signup from './pages/Signup';
import Verification from './pages/Verification.mail';
import Profile from './pages/Profile';
import Success from './pages/Success';
import Dashboard from './pages/Dashboard';

const App = () => {
  const [currentPage, setCurrentPage] = useState('welcome');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'signup':
        return <Signup onNavigate={handleNavigate} />;
      case 'verification':
        return <Verification onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      case 'success':
        return <Success onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="font-sans" style={{ border: '2px solid red', minHeight: '100vh' }}>
      {renderPage()}
    </div>
  );
};

export default App;
