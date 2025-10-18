import React from 'react';
import { Page } from './AdminLayout';
import { HomeIcon, TicketIcon, UsersIcon, ChartBarIcon, CogIcon, LogoutIcon } from './icons/AdminIcons';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <li
      className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors ${
        isActive
          ? 'bg-primary text-white'
          : 'text-sidebar-text hover:bg-sidebar-hover-bg hover:text-white'
      }`}
      onClick={onClick}
    >
      {icon}
      <span className="ml-3 font-medium">{label}</span>
    </li>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onLogout }) => {
  return (
    <aside className="w-64 bg-sidebar-bg text-white flex flex-col p-4 shadow-lg">
      <div className="text-2xl font-bold text-white mb-8 p-3">
        Rifa Pro
      </div>
      <nav className="flex-1">
        <ul>
          <NavItem
            icon={<HomeIcon />}
            label="Dashboard"
            isActive={activePage === 'dashboard'}
            onClick={() => setActivePage('dashboard')}
          />
          <NavItem
            icon={<TicketIcon />}
            label="Minhas Rifas"
            isActive={activePage === 'raffles'}
            onClick={() => setActivePage('raffles')}
          />
          <NavItem
            icon={<UsersIcon />}
            label="Colaboradores"
            isActive={activePage === 'collaborators'}
            onClick={() => setActivePage('collaborators')}
          />
          <NavItem
            icon={<ChartBarIcon />}
            label="Ranking"
            isActive={activePage === 'ranking'}
            onClick={() => setActivePage('ranking')}
          />
          <NavItem
            icon={<CogIcon />}
            label="Configurações"
            isActive={activePage === 'settings'}
            onClick={() => setActivePage('settings')}
          />
        </ul>
      </nav>
      <div>
        <div 
          onClick={onLogout}
          className="flex items-center p-3 cursor-pointer text-sidebar-text hover:bg-sidebar-hover-bg hover:text-white rounded-lg transition-colors">
          <LogoutIcon />
          <span className="ml-3 font-medium">Sair</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;