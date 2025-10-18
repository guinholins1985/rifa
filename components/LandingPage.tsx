import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import Prizes from './Prizes';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import Footer from './Footer';
import PurchaseModal from './PurchaseModal';
import { Raffle, Prize } from '../types';

const MOCK_RAFFLE: Raffle = {
  id: 'rfl-main',
  title: 'Ganhe um iPhone 15 Pro Max',
  description: 'Participe da nossa rifa e concorra a um novíssimo iPhone 15 Pro Max de 256GB. A sorte pode estar ao seu lado!',
  endDate: new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
  ticketPrice: 25.00,
  imageUrl: 'https://picsum.photos/seed/iphone15/800/600',
  ticketsSold: 342,
  totalTickets: 1000,
  status: 'active'
};

const MOCK_PRIZES: Prize[] = [
  { id: 'p-01', name: '1º Prêmio: iPhone 15 Pro', description: 'O grande vencedor leva para casa o lançamento da Apple.', imageUrl: 'https://picsum.photos/seed/iphone15-prize/400/300' },
  { id: 'p-02', name: '2º Prêmio: Apple Watch', description: 'Um smartwatch para conectar seu dia a dia.', imageUrl: 'https://picsum.photos/seed/watch/400/300' },
  { id: 'p-03', name: '3º Prêmio: AirPods Pro', description: 'Fones com cancelamento de ruído e áudio imersivo.', imageUrl: 'https://picsum.photos/seed/airpods/400/300' },
  { id: 'p-04', name: '4º Prêmio: Vale PIX R$500', description: 'Um prêmio em dinheiro para gastar como quiser.', imageUrl: 'https://picsum.photos/seed/pix/400/300' },
];


interface LandingPageProps {
  onAdminLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onAdminLoginClick }) => {
  const [isPurchaseModalOpen, setPurchaseModalOpen] = useState(false);

  return (
    <>
      <Header onBuyTicketsClick={() => setPurchaseModalOpen(true)} />
      <main>
        <Hero raffle={MOCK_RAFFLE} onBuyTicketsClick={() => setPurchaseModalOpen(true)} />
        <Prizes prizes={MOCK_PRIZES} />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer onAdminLoginClick={onAdminLoginClick} />

      {isPurchaseModalOpen && (
        <PurchaseModal
          raffle={MOCK_RAFFLE}
          onClose={() => setPurchaseModalOpen(false)}
        />
      )}
    </>
  );
};

export default LandingPage;