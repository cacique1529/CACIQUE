import React, { useState, useEffect } from 'react';

const OfferSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 24,
    seconds: 48
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-4 bg-yellow-50">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="bg-yellow-100 rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  📚 Você recebe:
                </h3>
                <div className="space-y-2 text-left">
                  <p className="flex items-center text-gray-700">
                    <span className="text-green-600 mr-3">✅</span>
                    eBook Comidinhas do Bebê
                  </p>
                  <p className="text-gray-600 text-sm ml-6">
                    (+100 receitas por fase e textura)
                  </p>
                </div>
                
                <div className="bg-purple-100 rounded-lg p-4 mt-4">
                  <h4 className="font-bold text-purple-800 mb-3">
                    ✨ + 5 bônus exclusivos:
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center">
                      <span className="mr-2">1️⃣</span>
                      Guia do Sono 😴
                    </p>
                    <p className="flex items-center">
                      <span className="mr-2">2️⃣</span>
                      Desmame Sem Traumas 👶
                    </p>
                    <p className="flex items-center">
                      <span className="mr-2">3️⃣</span>
                      Plano Alimentar 🍽️
                    </p>
                    <p className="flex items-center">
                      <span className="mr-2">4️⃣</span>
                      Checklist da IA ✅
                    </p>
                    <p className="flex items-center">
                      <span className="mr-2">5️⃣</span>
                      Lista de Substituições 📝
                    </p>
                  </div>
                </div>
                
                <p className="text-lg font-bold text-gray-800 mt-4">
                  ⚡ Tudo isso por apenas R$19,90
                </p>
              </div>
            </div>

            <div className="bg-pink-100 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold text-pink-700 mb-4 flex items-center justify-center">
                ⏰ Oferta por tempo limitado!
              </h3>
              
              <div className="flex justify-center space-x-4 mb-6">
                <div className="bg-red-500 text-white rounded-lg p-3 text-center min-w-[60px]">
                  <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs">horas</div>
                </div>
                <div className="bg-red-500 text-white rounded-lg p-3 text-center min-w-[60px]">
                  <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs">minutos</div>
                </div>
                <div className="bg-red-500 text-white rounded-lg p-3 text-center min-w-[60px]">
                  <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs">segundos</div>
                </div>
              </div>
            </div>

            <div className="text-center mb-8">
              <p className="text-gray-500 line-through text-lg mb-2">De R$197,00</p>
              <div className="bg-yellow-200 rounded-lg p-2 inline-block mb-4">
                <span className="text-orange-600 font-bold">90% OFF</span>
              </div>
              <p className="text-4xl font-bold text-red-600 mb-4">
                por apenas R$19,90
              </p>
              <p className="text-gray-600 mb-2">
                Você economiza <span className="font-bold text-green-600">R$177,10</span> e garante acesso imediato ao conteúdo que
              </p>
              <p className="text-gray-600">
                pode transformar a alimentação do seu bebê!
              </p>
            </div>

            <button className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-4 px-8 rounded-xl text-xl hover:from-pink-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              👈 QUERO AS RECEITINHAS AGORA! 💕 →
            </button>

            <p className="text-center text-gray-500 text-sm mt-4">
              Pagamento único e 100% seguro • Acesso imediato
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;