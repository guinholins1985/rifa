import React from 'react';
import StatCard from './StatCard';
import { CurrencyDollarIcon, TicketIcon, UsersIcon, ChartBarIcon } from './icons/AdminIcons';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary">Visão geral do seu sistema de rifas.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          icon={<CurrencyDollarIcon />} 
          title="Total Arrecadado" 
          value="R$ 45.876,50" 
        />
        <StatCard 
          icon={<TicketIcon />} 
          title="Bilhetes Vendidos" 
          value="12.345" 
        />
        <StatCard 
          icon={<UsersIcon />} 
          title="Clientes Ativos" 
          value="1.204" 
        />
        <StatCard 
          icon={<ChartBarIcon />} 
          title="Rifas Ativas" 
          value="3" 
        />
      </div>
      
      <div className="bg-card-bg p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold text-text-primary mb-4">Atividade Recente</h2>
        <p className="text-text-secondary">Gráficos e atividades recentes seriam exibidos aqui.</p>
        {/* Placeholder for future graphs or activity logs */}
      </div>
    </div>
  );
};

export default Dashboard;
