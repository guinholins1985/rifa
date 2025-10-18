import React, { useState, useEffect } from 'react';
import { Testimonial } from '../types';

interface TestimonialModalProps {
  testimonial: Testimonial | null;
  onClose: () => void;
  onSave: (testimonial: Testimonial) => void;
}

const TestimonialModal: React.FC<TestimonialModalProps> = ({ testimonial, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [comment, setComment] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    if (testimonial) {
      setName(testimonial.name);
      setLocation(testimonial.location);
      setComment(testimonial.comment);
      setAvatarUrl(testimonial.avatarUrl);
    } else {
      setName('');
      setLocation('');
      setComment('');
      setAvatarUrl('');
    }
  }, [testimonial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTestimonial: Testimonial = {
      id: testimonial ? testimonial.id : `t-${new Date().getTime()}`,
      name,
      location,
      comment,
      avatarUrl,
    };
    onSave(newTestimonial);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-base-100 rounded-lg shadow-2xl w-full max-w-lg text-text-primary animate-fade-in">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-primary">{testimonial ? 'Editar Depoimento' : 'Adicionar Depoimento'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-neutral text-3xl font-light">&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-4">
            <div>
              <label htmlFor="testimonial-name" className="block text-sm font-medium text-text-secondary mb-1">Nome</label>
              <input
                id="testimonial-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="testimonial-location" className="block text-sm font-medium text-text-secondary mb-1">Localização</label>
              <input
                id="testimonial-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
             <div>
              <label htmlFor="testimonial-avatar" className="block text-sm font-medium text-text-secondary mb-1">URL do Avatar</label>
              <input
                id="testimonial-avatar"
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="testimonial-comment" className="block text-sm font-medium text-text-secondary mb-1">Comentário</label>
              <textarea
                id="testimonial-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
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
              Salvar Depoimento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestimonialModal;
