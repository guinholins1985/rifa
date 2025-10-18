import React, { useState } from 'react';
import { Prize } from '../types';
import { PlusIcon, DotsVerticalIcon } from './icons/AdminIcons';
import PrizeModal from './PrizeModal';

const MOCK_ADMIN_PRIZES: Prize[] = [
  { id: 'p-01', name: '1º Prêmio: iPhone 15 Pro', description: 'O grande vencedor leva para casa o lançamento da Apple.', imageUrl: 'https://picsum.photos/seed/iphone15-prize/400/300' },
  { id: 'p-02', name: '2º Prêmio: Apple Watch', description: 'Um smartwatch para conectar seu dia a dia.', imageUrl: 'https://picsum.photos/seed/watch/400/300' },
  { id: 'p-03', name: '3º Prêmio: AirPods Pro', description: 'Fones com cancelamento de ruído e áudio imersivo.', imageUrl: 'https://picsum.photos/seed/airpods/400/300' },
  { id: 'p-04', name: '4º Prêmio: Vale PIX R$500', description: 'Um prêmio em dinheiro para gastar como quiser.', imageUrl: 'https://picsum.photos/seed/pix/400/300' },
  { id: 'p-05', name: 'MacBook Pro M3', description: 'Para a rifa de tecnologia.', imageUrl: 'https://picsum.photos/seed/macbook/400/300' },
  { id: 'p-06', name: 'Viagem para Cancún', description: 'Pacote completo para 2 pessoas.', imageUrl: 'https://picsum.photos/seed/cancun/400/300' },
];

const PrizesPage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);

    const handleOpenModal = (prize: Prize | null = null) => {
        setSelectedPrize(prize);
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPrize(null);
    }

    return (
        <div className="p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Prêmios</h1>
                    <p className="text-text-secondary">Gerencie os prêmios para suas rifas.</p>
                </div>
                <button 
                    onClick={() => handleOpenModal()}
                    className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
                    <PlusIcon />
                    <span className="ml-2">Adicionar Prêmio</span>
                </button>
            </header>

            <div className="bg-card-bg p-6 rounded-lg shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-xs text-text-secondary uppercase border-b border-gray-200">
                                <th className="py-3 px-4">Imagem</th>
                                <th className="py-3 px-4">Nome</th>
                                <th className="py-3 px-4">Descrição</th>
                                <th className="py-3 px-4 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_ADMIN_PRIZES.map(prize => (
                                <tr key={prize.id} className="border-b border-gray-200 hover:bg-gray-50">
                                    <td className="py-2 px-4">
                                        <img src={prize.imageUrl} alt={prize.name} className="w-16 h-16 object-cover rounded-md"/>
                                    </td>
                                    <td className="py-4 px-4 font-medium">{prize.name}</td>
                                    <td className="py-4 px-4 text-sm text-text-secondary">{prize.description}</td>
                                    <td className="py-4 px-4 text-center">
                                        <button onClick={() => handleOpenModal(prize)} className="text-gray-500 hover:text-primary"><DotsVerticalIcon /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <PrizeModal 
                    prize={selectedPrize} 
                    onClose={handleCloseModal} 
                    onSave={(prize) => { console.log('Saving prize:', prize); handleCloseModal(); }}
                />
            )}
        </div>
    );
};

export default PrizesPage;
