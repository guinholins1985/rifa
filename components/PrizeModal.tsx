import React, { useState, useEffect } from 'react';
import { Prize } from '../types';

interface PrizeModalProps {
  prize: Prize | null;
  onClose: () => void;
  onSave: (prize: Prize) => void;
}

const PrizeModal: React.FC<PrizeModalProps> = ({ prize, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (prize) {
      setName(prize.name);
      setDescription(prize.description);
      setImageUrl(prize.imageUrl);
    } else {
      setName('');
      setDescription('');
      setImageUrl('');
    }
  }, [prize]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPrize: Prize = {
      id: prize ? prize.id : `p-${new Date().getTime()}`,
      name,
      description,
      imageUrl,
    };
    onSave(newPrize);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-base-100 rounded-lg shadow-2xl w-full max-w-lg text-text-primary animate-fade-in">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-primary">{prize ? 'Editar Prêmio' : 'Adicionar Prêmio'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-neutral text-3xl font-light">&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-4">
            <div>
              <label htmlFor="prize-name" className="block text-sm font-medium text-text-secondary mb-1">Nome do Prêmio</label>
              <input
                id="prize-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="prize-description" className="block text-sm font-medium text-text-secondary mb-1">Descrição</label>
              <textarea
                id="prize-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="prize-image-url" className="block text-sm font-medium text-text-secondary mb-1">URL da Imagem</label>
              <input
                id="prize-image-url"
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          <div className="p-6 bg-base-200 border-t border-gray-200 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-text-secondary font-bold py-2 px-4 rounded-lg transition-colors">
              Cancelar
            </button>
            <button type="submit" className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Salvar Prêmio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PrizeModal;
