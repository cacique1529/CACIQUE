import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-pink-50 py-12 px-4">
      <div className="container mx-auto text-center text-gray-600">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Heart className="text-brand-pink" />
          <p className="font-bold text-brand-pink text-lg">Feito com amor para mamães e bebês</p>
        </div>
        <p className="mb-4">
          © 2025 Comidinhas do Bebê – Todos os direitos reservados.
        </p>
        <p className="text-sm mb-6">
          Este produto é informativo e não substitui orientação médica.
        </p>
        <div className="flex justify-center gap-4 md:gap-8 text-sm">
          <a href="#" className="hover:text-brand-pink">Política de Privacidade</a>
          <span>•</span>
          <a href="#" className="hover:text-brand-pink">Termos de Uso</a>
          <span>•</span>
          <a href="#" className="hover:text-brand-pink">Contato</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
