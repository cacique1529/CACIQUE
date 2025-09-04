import React from 'react';
import ImageCarousel from './ImageCarousel';

const PreviewSection: React.FC = () => {
  const recipeImages = [
    'https://images.pexels.com/photos/4259140/pexels-photo-4259140.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259707/pexels-photo-4259707.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259750/pexels-photo-4259750.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259751/pexels-photo-4259751.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4259752/pexels-photo-4259752.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-pink-600 mb-8 flex items-center">
            👀 Veja por dentro do eBook!
          </h2>
          
          <p className="text-lg text-gray-700 mb-8">
            Algumas das receitas que você vai encontrar
          </p>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-purple-200 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-purple-800 mb-4">
                    Legumes e peito de frango
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Ingredientes:</h4>
                      <ul className="text-gray-700 space-y-1 text-sm">
                        <li>• 2 colheres (sopa) de arroz</li>
                        <li>• 1 cenoura em cubos</li>
                        <li>• 1 batata em cubos</li>
                        <li>• 1 pequeno de peito de frango</li>
                        <li>• 1 colher (chá) de azeite de oliva</li>
                        <li>• 200ml de água filtrada</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Modo de preparo:</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Cozinhe a cenoura e a batata em uma panela até tudo ficar bem macio.
                        Cozinhe o peito de frango e depois desfie-o.
                        Misture com o arroz e os legumes, amasse para facilitar o consumo pelo bebê.
                        Regue com azeite de oliva antes de servir.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <ImageCarousel images={recipeImages} />
              </div>
            </div>
          </div>

          <div className="mt-12 bg-yellow-100 rounded-xl p-6">
            <h3 className="text-xl font-bold text-orange-700 mb-4 flex items-center">
              🎁 Bônus que você recebe junto:
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <span className="text-green-600 mr-3">✓</span>
                Cardápios prontos por idade
              </div>
              <div className="flex items-center text-gray-700">
                <span className="text-green-600 mr-3">✓</span>
                Checklist da introdução alimentar
              </div>
              <div className="flex items-center text-gray-700">
                <span className="text-green-600 mr-3">✓</span>
                Guia de texturas por fase
              </div>
              <div className="flex items-center text-gray-700">
                <span className="text-green-600 mr-3">✓</span>
                Sugestões para bebês seletivos
              </div>
              <div className="flex items-center text-gray-700">
                <span className="text-green-600 mr-3">✓</span>
                Calendário mensal de planejamento
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreviewSection;