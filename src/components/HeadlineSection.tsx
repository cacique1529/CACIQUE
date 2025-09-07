
import React from 'react';

const HeadlineSection: React.FC = () => {
  return (
    <section className="bg-pink-100 py-12 px-4 text-center">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Introdução alimentar feita de forma errada pode causar infecções e alergias no seu bebê!
        </h2>
        <p className="text-lg text-gray-600">
          Criado por especialista em nutrição infantil, o Método Mamãe Tranquila é o guia simples e prático que elimina o medo, a insegurança e a confusão da introdução alimentar.
        </p>
      </div>
    </section>
  );
};

export default HeadlineSection;
