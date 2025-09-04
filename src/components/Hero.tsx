import React from 'react';
import { Apple, Banana } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-pink-200 to-pink-300 py-16 px-4">
      <div className="container mx-auto text-center">
        <div className="flex items-center justify-center mb-6">
          <Apple className="w-8 h-8 text-red-500 mr-2" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Comidinhas do Bebê
          </h1>
          <Banana className="w-8 h-8 text-yellow-500 ml-2" />
        </div>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
          +100 receitas nutritivas e emocionantes para transformar a alimentação do seu bebê
        </p>
      </div>
    </section>
  );
};

export default Hero;