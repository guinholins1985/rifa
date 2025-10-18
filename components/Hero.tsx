
import React from 'react';
import { Raffle } from '../types';
import Countdown from './Countdown';

interface HeroProps {
  raffle: Raffle;
  onBuyTicketsClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ raffle, onBuyTicketsClick }) => {
  return (
    <section id="inicio" className="bg-base-100">
      <div className="container mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary mb-4 leading-tight">{raffle.title}</h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0 mb-8">{raffle.description}</p>
          
          <div className="mb-10">
            <Countdown targetDate={raffle.endDate} />
          </div>

          <button 
            onClick={onBuyTicketsClick}
            className="bg-primary hover:bg-primary-focus text-white font-bold py-4 px-10 rounded-full text-lg transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Comprar Bilhetes Agora
          </button>
        </div>
        <div className="flex justify-center">
            <img src={raffle.imageUrl} alt={raffle.title} className="rounded-2xl shadow-2xl w-full max-w-md lg:max-w-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;