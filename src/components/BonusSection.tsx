import React from 'react';
import ImageCarousel from './ImageCarousel';

const BonusSection: React.FC = () => {
  const bonusImages = [
    'https://images.pexels.com/photos/4259140/pexels-photo-4259140.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259707/pexels-photo-4259707.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259750/pexels-photo-4259750.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259751/pexels-photo-4259751.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259752/pexels-photo-4259752.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  return (
    <section className="py-16 px-4 bg-green-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-red-600 mb-8 flex items-center">
            🎁 🎁 Presentinhos que você leva junto!
          </h2>
          
          <p className="text-lg text-gray-700 mb-8">
            Além do eBook completo com mais de 100 receitinhas, você ainda recebe 
            esses bônus incríveis para facilitar ainda mais sua rotina:
          </p>

          <ImageCarousel images={bonusImages} />

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-pink-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-brown-800 mb-4">
                AMAMENTAÇÃO
              </h3>
              <div className="text-6xl mb-4">🤱</div>
              <p className="text-gray-700">
                Guia completo sobre amamentação e introdução alimentar
              </p>
            </div>

            <div className="bg-blue-100 rounded-xl p-6">
              <h3 className="text-xl font-bold text-blue-800 mb-4">
                Dicas de Armazenamento de Alimentos para Bebês
              </h3>
              <div className="text-6xl mb-4">👶</div>
              <div className="bg-purple-200 rounded-lg p-3 inline-block">
                <span className="text-purple-800 font-bold">Dani Santos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BonusSection;