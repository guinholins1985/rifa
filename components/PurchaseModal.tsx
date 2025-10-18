
import React, { useState, useMemo } from 'react';
import { Raffle } from '../types';

interface PurchaseModalProps {
  raffle: Raffle;
  onClose: () => void;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ raffle, onClose }) => {
  const [ticketCount, setTicketCount] = useState(1);

  const handleIncrement = () => setTicketCount(prev => prev + 1);
  const handleDecrement = () => setTicketCount(prev => (prev > 1 ? prev - 1 : 1));

  const totalPrice = useMemo(() => {
    return (ticketCount * raffle.ticketPrice).toFixed(2);
  }, [ticketCount, raffle.ticketPrice]);

  const handleCheckout = () => {
    alert(`Compra de ${ticketCount} bilhete(s) por R$${totalPrice} finalizada! (Simulação)`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-base-100 rounded-lg shadow-2xl w-full max-w-lg text-text-primary animate-fade-in">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-primary">Comprar Bilhetes</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-neutral text-3xl font-light">&times;</button>
        </div>

        <div className="p-8">
          <div className="mb-6 text-center">
            <h3 className="text-xl font-semibold">{raffle.title}</h3>
            <p className="text-text-secondary">Preço por bilhete: R$ {raffle.ticketPrice.toFixed(2)}</p>
          </div>
          
          <div className="mb-8">
            <label htmlFor="ticket-count" className="block text-sm font-medium text-text-secondary mb-2 text-center">Quantidade de Bilhetes</label>
            <div className="flex items-center justify-center space-x-4">
              <button onClick={handleDecrement} className="bg-base-300 hover:bg-gray-300 rounded-full w-12 h-12 text-2xl font-bold transition-colors">-</button>
              <input 
                id="ticket-count"
                type="text" 
                value={ticketCount} 
                readOnly 
                className="w-24 bg-base-200 text-text-primary text-center text-3xl font-bold border border-gray-300 rounded-md p-2"
              />
              <button onClick={handleIncrement} className="bg-base-300 hover:bg-gray-300 rounded-full w-12 h-12 text-2xl font-bold transition-colors">+</button>
            </div>
          </div>

          <div className="bg-base-200 p-4 rounded-md mb-8 border border-gray-200">
            <h4 className="font-bold mb-2">Resumo do Pedido</h4>
            <div className="flex justify-between text-text-secondary">
              <span>{ticketCount} x Bilhete(s)</span>
              <span>R$ {totalPrice}</span>
            </div>
            <div className="flex justify-between mt-2 pt-2 border-t border-gray-300 font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">R$ {totalPrice}</span>
            </div>
          </div>
          
          <button 
            onClick={handleCheckout}
            className="w-full bg-secondary hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg text-lg transition duration-300 transform hover:scale-105"
          >
            Finalizar Compra com Pix
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;