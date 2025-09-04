import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-red-500 mb-8 text-center">
            "Meu bebê não quer comer... o que eu faço?"
          </h2>
          
          <p className="text-lg text-gray-700 mb-12 text-center leading-relaxed">
            Se você sente um aperto no peito cada vez que ele empurra o pratinho...
            Você não está sozinha nessa jornada.
          </p>

          <div className="bg-red-50 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-red-600 mb-6 flex items-center">
              🍽️ O que é o Comidinhas do Bebê?
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Mais de 100 receitas nutritivas, divididas por fase e horário, 
              pensadas para o paladar e o desenvolvimento do seu bebê. 
              Testadas, aprovadas e feitas com muito amor.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-100 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">👶</div>
              <h4 className="font-bold text-orange-700 mb-2">Por Idade</h4>
              <p className="text-gray-700 text-sm">
                Receitas adaptadas para cada fase do desenvolvimento
              </p>
            </div>
            
            <div className="bg-green-100 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🥄</div>
              <h4 className="font-bold text-green-700 mb-2">Por Textura</h4>
              <p className="text-gray-700 text-sm">
                Do mais lisinho ao mais texturizado, respeitando o desenvolvimento
              </p>
            </div>
            
            <div className="bg-purple-100 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🍽️</div>
              <h4 className="font-bold text-purple-700 mb-2">Por Refeição</h4>
              <p className="text-gray-700 text-sm">
                Café da manhã, almoço, lanche e jantar completos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;