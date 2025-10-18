
import React from 'react';
import { FacebookIcon } from './icons/FacebookIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { TwitterIcon } from './icons/TwitterIcon';


const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-neutral text-text-on-dark py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-4">Rifa Pro</h3>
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
        <p>&copy; {new Date().getFullYear()} Rifa Pro. Todos os direitos reservados.</p>
        <p className="text-sm text-gray-500 mt-2">contato@rifapro.com</p>
      </div>
    </footer>
  );
};

export default Footer;