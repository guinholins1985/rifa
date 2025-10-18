import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import RafflesList from './RafflesList';
import PrizesPage from './PrizesPage';
import HowItWorksPage from './HowItWorksPage';
import TestimonialsPage from './TestimonialsPage';
import ContactsPage from './ContactsPage';

interface AdminLayoutProps {
  onLogout: () => void;
}

type AdminView = 'dashboard' | 'raffles' | 'prizes' | 'how-it-works' | 'testimonials' | 'contacts';

const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'raffles':
        return <RafflesList />;
      case 'prizes':
        return <PrizesPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'testimonials':
        return <TestimonialsPage />;
      case 'contacts':
        return <ContactsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-content-bg">
      <Sidebar 
        currentView={currentView}
        onSetView={setCurrentView}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminLayout;
