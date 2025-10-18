
import React from 'react';

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="text-center p-8 bg-base-100 rounded-lg border border-gray-200 shadow-sm">
    <div className="text-5xl font-extrabold text-secondary mb-4">{number}</div>
    <h3 className="text-2xl font-bold text-text-primary mb-2">{title}</h3>
    <p className="text-text-secondary">{description}</p>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 bg-base-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-text-primary">Como Funciona?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Step 
            number="01" 
            title="Escolha a Rifa" 
            description="Navegue pelas rifas ativas e escolha a que mais lhe agrada."
          />
          <Step 
            number="02" 
            title="Compre Bilhetes" 
            description="Selecione a quantidade de bilhetes que deseja e finalize o pagamento seguro."
          />
          <Step 
            number="03" 
            title="Aguarde e Torça" 
            description="Acompanhe o sorteio e boa sorte! O vencedor será notificado."
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;