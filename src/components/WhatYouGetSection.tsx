import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const packageItems = [
  'eBook Comidinhas do Bebê (+100 receitas)',
  'Guia do Sono do Bebê',
  'Guia do Desmame Gentil',
  'Plano Alimentar para o Mês',
  'Checklist Completo da IA',
  'Lista de Alimentos e Substituições',
];

const WhatYouGetSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-creme">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          O que você vai receber com <span className="text-brand-pink">acesso IMEDIATO:</span>
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Image Column */}
          <div className="md:w-1/2 w-full flex justify-center">
            <img 
              src="/assets/ebook-mockup-combined.webp" 
              alt="Mockup do eBook e bônus" 
              className="w-full h-auto object-contain" 
            />
          </div>

          {/* Content Column */}
          <div className="md:w-1/2 w-full text-left flex flex-col">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Todo esse pacote está incluso:</h3>
            <div className="space-y-4 mb-8">
              {packageItems.map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="text-pink-500 w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 text-lg">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            {/* CTA Button */}
            <a 
              href="https://www.ggcheckout.com/checkout/v2/GoKwmdXgZJbM9mNJORoq"
              className="bg-green-500 text-white font-bold text-xl py-4 px-8 rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105 w-full text-center animate-pulse"
            >
              QUERO COMPRAR AGORA
            </a>
            <p className="text-gray-500 text-sm mt-4 text-center">
              Compra 100% segura com 30 dias de garantia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
