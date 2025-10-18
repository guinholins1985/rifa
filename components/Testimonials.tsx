
import React from 'react';
import { Testimonial } from '../types';
import { StarIcon } from './icons/StarIcon';

const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: 't-01', name: 'João Silva', location: 'São Paulo, SP', comment: 'Nunca imaginei que ganharia! O processo foi super simples e o prêmio chegou rápido. Super recomendo!', avatarUrl: 'https://picsum.photos/seed/joao/100' },
  { id: 't-02', name: 'Maria Oliveira', location: 'Rio de Janeiro, RJ', comment: 'Participei por diversão e acabei ganhando o prêmio principal. O site é muito confiável. Estou muito feliz!', avatarUrl: 'https://picsum.photos/seed/maria/100' },
  { id: 't-03', name: 'Carlos Pereira', location: 'Belo Horizonte, MG', comment: 'Uma experiência fantástica! Desde a compra do bilhete até a entrega do prêmio. Com certeza participarei de novo.', avatarUrl: 'https://picsum.photos/seed/carlos/100' },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-base-100 p-8 rounded-lg shadow-md flex flex-col h-full">
    <div className="flex items-center mb-4">
        <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4 border-2 border-primary" />
        <div>
            <h4 className="font-bold text-lg text-text-primary">{testimonial.name}</h4>
            <p className="text-sm text-text-secondary">{testimonial.location}</p>
        </div>
    </div>
    <div className="flex mb-4 text-accent">
      {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
    </div>
    <p className="text-text-secondary italic flex-grow">"{testimonial.comment}"</p>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-base-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-text-primary">O Que Dizem Nossos Ganhadores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;