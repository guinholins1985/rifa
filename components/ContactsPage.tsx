import React from 'react';

const ContactsPage: React.FC = () => {
    // In a real app, this would list messages from a contact form.
    return (
        <div className="p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-text-primary">Contatos</h1>
                <p className="text-text-secondary">Visualize as mensagens enviadas através do formulário de contato.</p>
            </header>
            <div className="bg-card-bg p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-bold text-text-primary mb-4">Caixa de Entrada</h2>
                <p className="text-text-secondary">Nenhuma mensagem nova. A lista de contatos e mensagens seria exibida aqui.</p>
                {/* Placeholder for messages list */}
            </div>
        </div>
    );
};

export default ContactsPage;
