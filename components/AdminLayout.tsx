import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import RafflesList from './RafflesList';

export type Page = 'dashboard' | 'raffles' | 'collaborators' | 'ranking' | 'settings';

interface AdminLayoutProps {
  onLogout: () => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout }) => {
  const [activePage, setActivePage] = useState<Page>('dashboard');

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'raffles':
        return <RafflesList />;
      // Add cases for other pages here
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-content-bg text-text-primary">
      <Sidebar activePage={activePage} setActivePage={setActivePage} onLogout={onLogout} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminLayout;