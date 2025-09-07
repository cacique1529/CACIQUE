
import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, Rocket, ShieldCheck, ShoppingBag } from 'lucide-react';

const OfferSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 3,
    minutes: 52,
    seconds: 57,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) {
        // Timer reached zero
      } else {
        let seconds = timeLeft.seconds - 1;
        let minutes = timeLeft.minutes;
        let hours = timeLeft.hours;

        if (seconds < 0) {
          seconds = 59;
          minutes = minutes - 1;
        }
        if (minutes < 0) {
          minutes = 59;
          hours = hours - 1;
        }

        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <section className="py-16 bg-creme">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg border-2 border-pink-200 text-center">

          {/* Countdown Timer */}
          <div className="border-2 border-red-200 rounded-xl p-4 text-center mb-6 bg-pink-100 border-pink-300">
            <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="text-red-500 w-6 h-6" />
                <h3 className="text-red-500 font-bold text-xl">OFERTA EXPIRA EM:</h3>
            </div>
            <p className="text-gray-600 mb-4">Após esse prazo o valor volta para R$97,00!</p>
            <div className="flex justify-center items-center gap-2 md:gap-4">
              <div className="bg-red-500 text-white p-3 rounded-lg">
                <div className="text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs">horas</div>
              </div>
              <div className="text-3xl font-bold text-red-500">:</div>
              <div className="bg-red-500 text-white p-3 rounded-lg">
                <div className="text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs">minutos</div>
              </div>
              <div className="text-3xl font-bold text-red-500">:</div>
              <div className="bg-red-500 text-white p-3 rounded-lg">
                <div className="text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs">segundos</div>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="text-center mb-4 flex items-center justify-center gap-4">
            <p className="text-gray-500 line-through text-2xl">De R$97,00</p>
            <span className="bg-red-500 text-white font-bold py-1 px-3 rounded-full text-lg">70% OFF</span>
          </div>

          {/* Main Offer Box */}
          <div className="bg-yellow-100 border-2 border-yellow-300 rounded-xl p-6 text-center mb-6">
            <p className="text-gray-800 text-xl font-bold">HOJE por apenas</p>
            <p className="text-green-600 font-bold text-6xl my-2">R$29,90</p>
            <div className="flex items-center justify-center gap-2">
                <AlertTriangle className="text-red-500 w-5 h-5" />
                <p className="text-red-500 font-semibold">ATENÇÃO: Após o prazo volta para R$97,00!</p>
            </div>
          </div>

          {/* Savings & Delivery */}
          <div className="text-center text-gray-800 space-y-2 mb-6">
            <div className="flex items-center justify-center gap-2">
                <ShoppingBag className="text-green-600"/>
                <p>Você economiza <span className="font-bold text-green-600">R$67,10</span> e garante acesso imediato!</p>
            </div>
            <p className="font-bold">📲 Recebe tudo por email em segundos!</p>
          </div>

          {/* CTA Button */}
          <a
            href="https://www.ggcheckout.com/checkout/v2/GoKwmdXgZJbM9mNJORoq"
            className="inline-block bg-green-400 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:bg-green-500 transition-transform transform hover:scale-105 text-center whitespace-nowrap text-sm sm:text-lg md:text-xl"
          >
           QUERO ACESSO COM DESCONTO!
          </a>

          <p className="text-center text-gray-500 text-sm mt-4">
            Pagamento único e 100% seguro • Acesso imediato
          </p>

        </div>
      </div>
    </section>
  );
};

export default OfferSection;
