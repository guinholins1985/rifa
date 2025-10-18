import React from 'react';
import { FacebookIcon } from './icons/FacebookIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { TwitterIcon } from './icons/TwitterIcon';

interface FooterProps {
  onAdminLoginClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminLoginClick }) => {
  return (
    <footer id="contato" className="bg-neutral text-text-on-dark py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-4">RIFAR</h3>
        <p className="mb-6 text-gray-400">Sua chance de ganhar prêmios incríveis!</p>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-primary transition duration-300">
            <FacebookIcon />
          </a>
          <a href="#" className="text-gray-400 hover:text-primary transition duration-300">
            <TwitterIcon />
          </a>
          <a href="#" className="text-gray-400 hover:text-primary transition duration-300">
            <InstagramIcon />
          </a>
        </div>
        <div className='border-t border-gray-700 pt-6'>
          <p>&copy; {new Date().getFullYear()} RIFAR. Todos os direitos reservados.</p>
          <p className="text-sm text-gray-500 mt-2">contato@rifapro.com</p>
          {onAdminLoginClick && (
            <div className="mt-4">
              <button 
                onClick={onAdminLoginClick}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Acesso Admin
              </button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;