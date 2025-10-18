import React, { useState } from 'react';
import { Testimonial } from '../types';
import { PlusIcon, DotsVerticalIcon } from './icons/AdminIcons';
import TestimonialModal from './TestimonialModal';

const MOCK_ADMIN_TESTIMONIALS: Testimonial[] = [
  { id: 't-01', name: 'João Silva', location: 'São Paulo, SP', comment: 'Nunca imaginei que ganharia! O processo foi super simples e o prêmio chegou rápido. Super recomendo!', avatarUrl: 'https://picsum.photos/seed/joao/100' },
  { id: 't-02', name: 'Maria Oliveira', location: 'Rio de Janeiro, RJ', comment: 'Participei por diversão e acabei ganhando o prêmio principal. O site é muito confiável. Estou muito feliz!', avatarUrl: 'https://picsum.photos/seed/maria/100' },
  { id: 't-03', name: 'Carlos Pereira', location: 'Belo Horizonte, MG', comment: 'Uma experiência fantástica! Desde a compra do bilhete até a entrega do prêmio. Com certeza participarei de novo.', avatarUrl: 'https://picsum.photos/seed/carlos/100' },
];

const TestimonialsPage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);

    const handleOpenModal = (testimonial: Testimonial | null = null) => {
        setSelectedTestimonial(testimonial);
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedTestimonial(null);
    }
    
    // In a real app, this would update state/call an API
    const handleSaveTestimonial = (testimonial: Testimonial) => {
        console.log('Saving testimonial:', testimonial);
        handleCloseModal();
    }

    return (
        <div className="p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">Depoimentos</h1>
                    <p className="text-text-secondary">Gerencie os depoimentos exibidos na página inicial.</p>
                </div>
                <button 
                    onClick={() => handleOpenModal()}
                    className="bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
                    <PlusIcon />
                    <span className="ml-2">Adicionar Depoimento</span>
                </button>
            </header>

            <div className="bg-card-bg p-6 rounded-lg shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-xs text-text-secondary uppercase border-b border-gray-200">
                                <th className="py-3 px-4">Autor</th>
                                <th className="py-3 px-4">Comentário</th>
                                <th className="py-3 px-4 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_ADMIN_TESTIMONIALS.map(testimonial => (
                                <tr key={testimonial.id} className="border-b border-gray-200 hover:bg-gray-50">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center">
                                            <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-10 h-10 rounded-full mr-4"/>
                                            <div>
                                                <p className="font-medium">{testimonial.name}</p>
                                                <p className="text-sm text-text-secondary">{testimonial.location}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-text-secondary italic">"{testimonial.comment}"</td>
                                    <td className="py-4 px-4 text-center">
                                        <button onClick={() => handleOpenModal(testimonial)} className="text-gray-500 hover:text-primary"><DotsVerticalIcon /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <TestimonialModal 
                    testimonial={selectedTestimonial} 
                    onClose={handleCloseModal} 
                    onSave={handleSaveTestimonial}
                />
            )}
        </div>
    );
};

export default TestimonialsPage;
