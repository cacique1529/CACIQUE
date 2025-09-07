import React from 'react';
import { Lock, Leaf, Zap } from 'lucide-react';

const System3SSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          O segredo do Método Mamãe <br /> Tranquila: Sistema 3S
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Seguro */}
          <div className="bg-pink-50 rounded-xl p-8 shadow-md">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-3 w-16 h-16 flex items-center justify-center">
                <Lock className="text-pink-500 w-8 h-8" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Seguro</h3>
            <p className="text-gray-600">Alimentos e texturas adequados para cada idade.</p>
          </div>

          {/* Card 2: Saudável */}
          <div className="bg-pink-50 rounded-xl p-8 shadow-md">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-3 w-16 h-16 flex items-center justify-center">
                <Leaf className="text-pink-500 w-8 h-8" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Saudável</h3>
            <p className="text-gray-600">Receitas nutritivas e sem ultraprocessados.</p>
          </div>

          {/* Card 3: Simples */}
          <div className="bg-pink-50 rounded-xl p-8 shadow-md">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-3 w-16 h-16 flex items-center justify-center">
                <Zap className="text-pink-500 w-8 h-8" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Simples</h3>
            <p className="text-gray-600">Cardápios e listas prontas, para aplicar em minutos.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-3xl mx-auto">
          <p className="text-gray-700 italic text-xl">
            "Como nutricionista infantil, eu testei cada receita e organizei os cardápios para garantir segurança e variedade na alimentação do bebê."
          </p>
          <p className="text-pink-500 font-bold mt-4 text-right">- Especialista Adriana</p>
        </div>
      </div>
    </section>
  );
};

export default System3SSection;
