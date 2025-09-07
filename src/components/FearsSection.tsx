import React from 'react';
import { HelpCircle } from 'lucide-react';

const fears = [
  'Quais temperos pode ou não usar no começo da introdução alimentar...',
  'Se precisa bater tudo no liquidificador ou pode oferecer de outra forma...',
  'Se o bebê pode comer cru ou precisa cozinhar tudo...',
  'Quando (e se) pode usar sal na comida do bebê...',
  'Como deixar os alimentos mais atrativos para o bebê aceitar de forma natural...',
];

const FearsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
          Se você mamãe não sabe...
        </h2>
        
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 p-8 rounded-2xl bg-cover bg-center"
          style={{ backgroundImage: 'url(https://i.postimg.cc/wjBpSS0B/FUNDO.webp)' }}
        >
          {fears.map((fear, index) => (
            <div 
              key={index} 
              className={`bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg flex items-start transform hover:scale-105 transition-transform duration-300 ${fears.length % 2 !== 0 && index === fears.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <HelpCircle className="text-brand-pink w-8 h-8 mr-4 mt-1 flex-shrink-0" />
              <p className="text-gray-900 font-medium text-lg">{fear}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border-t-4 border-brand-pink">
            <div className="text-center">
                <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
                    👉 <strong>Então você não está sozinha!</strong> Muitas mães ficam perdidas nesse momento e acabam caindo sempre na mesma rotina — o que deixa a refeição sem graça e faz o bebê recusar.
                </p>
            </div>
            
            <div className="h-px bg-gray-200 my-8"></div>

            <div className="text-center">
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                    Com o <strong className="text-brand-pink">Método Mamãe Tranquila</strong>, você descobre como variar os sabores, texturas e apresentações de forma simples, sem medo e sem dúvidas. Assim, seu bebê ganha autonomia, curiosidade e vontade de comer.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FearsSection;
