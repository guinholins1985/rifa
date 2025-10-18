
import React from 'react';

interface HeaderProps {
  onBuyTicketsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBuyTicketsClick }) => {
  return (
    <header className="bg-base-100/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">
          Rifa Pro
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#inicio" className="text-text-primary font-medium hover:text-primary transition duration-300">Início</a>
          <a href="#premios" className="text-text-primary font-medium hover:text-primary transition duration-300">Prêmios</a>
          <a href="#como-funciona" className="text-text-primary font-medium hover:text-primary transition duration-300">Como Funciona</a>
          <a href="#depoimentos" className="text-text-primary font-medium hover:text-primary transition duration-300">Depoimentos</a>
          <a href="#contato" className="text-text-primary font-medium hover:text-primary transition duration-300">Contato</a>
        </div>
        <button 
          onClick={onBuyTicketsClick}
          className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-6 rounded-full transition duration-300 transform hover:scale-105 shadow-md"
        >
          Comprar Bilhetes
        </button>
      </nav>
    </header>
  );
};

export default Header;