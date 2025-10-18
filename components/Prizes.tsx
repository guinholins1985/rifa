
import React from 'react';
import { Prize } from '../types';

interface PrizesProps {
  prizes: Prize[];
}

const PrizeCard: React.FC<{ prize: Prize }> = ({ prize }) => (
  <div className="bg-base-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
    <img src={prize.imageUrl} alt={prize.name} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-primary">{prize.name}</h3>
      <p className="text-text-secondary mt-2">{prize.description}</p>
    </div>
  </div>
);

const Prizes: React.FC<PrizesProps> = ({ prizes }) => {
  return (
    <section id="premios" className="py-20 bg-base-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-text-primary">Prêmios Incríveis em Disputa</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {prizes.map((prize) => (
            <PrizeCard key={prize.id} prize={prize} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prizes;