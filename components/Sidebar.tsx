import React from 'react';
import { HomeIcon, ClipboardListIcon, GiftIcon, QuestionMarkCircleIcon, ChatAlt2Icon, MailIcon, LogoutIcon } from './icons/AdminIcons';

type AdminView = 'dashboard' | 'raffles' | 'prizes' | 'how-it-works' | 'testimonials' | 'contacts';

interface SidebarProps {
  currentView: AdminView;
  onSetView: (view: AdminView) => void;
  onLogout: () => void;
}

const SidebarLink: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li className="mb-2">
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(); }}
      className={`flex items-center p-3 rounded-lg transition-colors ${
        isActive
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:bg-gray-200'
      }`}
    >
      {icon}
      <span className="ml-4 font-medium">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, onSetView, onLogout }) => {
  return (
    <aside className="w-64 bg-card-bg text-text-primary flex flex-col h-screen shadow-md">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-primary">RIFAR Admin</h1>
      </div>
      <nav className="flex-1 p-4">
        <ul>
          <SidebarLink icon={<HomeIcon />} label="Dashboard" isActive={currentView === 'dashboard'} onClick={() => onSetView('dashboard')} />
          <SidebarLink icon={<ClipboardListIcon />} label="Rifas" isActive={currentView === 'raffles'} onClick={() => onSetView('raffles')} />
          <SidebarLink icon={<GiftIcon />} label="Prêmios" isActive={currentView === 'prizes'} onClick={() => onSetView('prizes')} />
          <SidebarLink icon={<QuestionMarkCircleIcon />} label="Como Funciona" isActive={currentView === 'how-it-works'} onClick={() => onSetView('how-it-works')} />
          <SidebarLink icon={<ChatAlt2Icon />} label="Depoimentos" isActive={currentView === 'testimonials'} onClick={() => onSetView('testimonials')} />
          <SidebarLink icon={<MailIcon />} label="Contatos" isActive={currentView === 'contacts'} onClick={() => onSetView('contacts')} />
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <button
            onClick={onLogout}
            className="w-full flex items-center p-3 rounded-lg text-text-secondary hover:bg-red-100 hover:text-red-700 transition-colors"
        >
            <LogoutIcon />
            <span className="ml-4 font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
