import React from 'react';

const HowItWorksPage: React.FC = () => {
    // In a real app, this would be a form to edit the steps.
    return (
        <div className="p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-text-primary">Como Funciona</h1>
                <p className="text-text-secondary">Gerencie a seção "Como Funciona" da sua página inicial.</p>
            </header>
            <div className="bg-card-bg p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-bold text-text-primary mb-4">Editar Etapas</h2>
                <p className="text-text-secondary">A funcionalidade para editar as etapas da seção "Como Funciona" seria implementada aqui.</p>
                {/* Placeholder for form */}
            </div>
        </div>
    );
};

export default HowItWorksPage;
