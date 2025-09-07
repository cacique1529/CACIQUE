
import React from 'react';

const MethodSection: React.FC = () => {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Apresentamos o Método <br /> Mamãe Tranquila 🍼
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Um guia validado por uma mamãe especialista em introdução <br /> alimentar que ensina, de forma clara e prática, como introduzir os <br /> alimentos do seu bebê sem estresse:
        </p>
        <div className="flex justify-center mb-8">
          <img 
            src="https://i.postimg.cc/8z23k9TD/Gemini-Generated-Image-17phdv17phdv17ph.png" 
            alt="Mamãe Tranquila" 
            className="rounded-full w-80 h-80 object-cover" 
          />
        </div>
        <ul className="text-left inline-block">
          <li className="flex items-center mb-4">
            <span className="text-red-500 mr-2">✓</span>
            <span>O que oferecer em cada fase, sem medo de errar.</span>
          </li>
          <li className="flex items-center mb-4">
            <span className="text-red-500 mr-2">✓</span>
            <span>Cardápios semanais prontos para baixar e aplicar em minutos.</span>
          </li>
          <li className="flex items-center mb-4">
            <span className="text-red-500 mr-2">✓</span>
            <span>Receitas rápidas, simples e nutritivas (menos de 15 minutos).</span>
          </li>
          <li className="flex items-center mb-4">
            <span className="text-red-500 mr-2">✓</span>
            <span>Checklist da introdução alimentar para seguir passo a passo.</span>
          </li>
          <li className="flex items-center mb-4">
            <span className="text-red-500 mr-2">✓</span>
            <span>Planejamento prático da semana para economizar tempo e organizar a rotina.</span>
          </li>
        </ul>
        <p className="text-xl text-red-500 font-bold mt-8">
          Tudo em formato simples, direto e fácil de aplicar no dia a dia.
        </p>
      </div>
    </section>
  );
};

export default MethodSection;
