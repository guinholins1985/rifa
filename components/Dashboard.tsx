import React from 'react';
import StatCard from './StatCard';
import { Raffle } from '../types';
import { DollarSignIcon, TicketIcon, UsersIcon, CheckCircleIcon, PlusIcon, DotsVerticalIcon } from './icons/AdminIcons';

const MOCK_RAFFLES: Raffle[] = [
    { id: 'rfl-001', title: 'Sorteio iPhone 15 Pro Max', status: 'active', ticketsSold: 850, totalTickets: 1000, ticketPrice: 10, imageUrl: '', description: '', endDate: new Date() },
    { id: 'rfl-002', title: 'MacBook Pro M3', status: 'active', ticketsSold: 450, totalTickets: 500, ticketPrice: 20, imageUrl: '', description: '', endDate: new Date() },
    { id: 'rfl-003', title: 'Prêmio PIX R$5.000', status: 'finished', ticketsSold: 2000, totalTickets: 2000, ticketPrice: 2.5, imageUrl: '', description: '', endDate: new Date() },
    { id: 'rfl-004', title: 'Kit Gamer Completo', status: 'draft', ticketsSold: 0, totalTickets: 1500, ticketPrice: 5, imageUrl: '', description: '', endDate: new Date() },
];

const StatusBadge: React.FC<{ status: Raffle['status'] }> = ({ status }) => {
    const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-flex items-center';
    switch (status) {
        case 'active':
            return <span className={`${baseClasses} bg-green-100 text-green-800`}>Ativa</span>;
        case 'finished':
            return <span className={`${baseClasses} bg-gray-200 text-gray-800`}>Finalizada</span>;
        case 'draft':
            return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Rascunho</span>;
    }
}

const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
    <div className="w-full bg-gray-200 rounded-full h-2">
        <div className="bg-primary h-2 rounded-full" style={{ width: `${value}%` }}></div>
    </div>
);

const Dashboard: React.FC = () => {
    return (
        <div className="p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
                    <p className="text-text-secondary">Bem-vindo de volta, Igor!</p>
                </div>
                 <button className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
                    <PlusIcon />
                    <span className="ml-2">Criar Nova Rifa</span>
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={<DollarSignIcon />} title="Faturamento Total" value="R$ 15.750,00" />
                <StatCard icon={<TicketIcon />} title="Rifas Ativas" value="2" />
                <StatCard icon={<UsersIcon />} title="Bilhetes Vendidos" value="1.300" />
                <StatCard icon={<CheckCircleIcon />} title="Rifas Finalizadas" value="1" />
            </div>

            <div className="bg-card-bg p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-bold text-text-primary mb-4">Minhas Rifas Recentes</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-xs text-text-secondary uppercase border-b border-gray-200">
                                <th className="py-3 px-4">Nome</th>
                                <th className="py-3 px-4">Status</th>
                                <th className="py-3 px-4">Vendidos</th>
                                <th className="py-3 px-4">Progresso</th>
                                <th className="py-3 px-4 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_RAFFLES.map(raffle => (
                                <tr key={raffle.id} className="border-b border-gray-200 hover:bg-gray-50">
                                    <td className="py-4 px-4 font-medium">{raffle.title}</td>
                                    <td className="py-4 px-4"><StatusBadge status={raffle.status} /></td>
                                    <td className="py-4 px-4">{raffle.ticketsSold} / {raffle.totalTickets}</td>
                                    <td className="py-4 px-4"><ProgressBar value={(raffle.ticketsSold / raffle.totalTickets) * 100} /></td>
                                    <td className="py-4 px-4 text-center">
                                        <button className="text-gray-500 hover:text-primary"><DotsVerticalIcon /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
