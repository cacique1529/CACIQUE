import React from 'react';
import { ShieldCheck } from 'lucide-react';

const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-16 bg-creme">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-8">
            <ShieldCheck className="text-brand-pink w-8 h-8" />
            <h2 className="text-3xl md:text-4xl font-bold text-brand-pink">
              Garantia incondicional de 30 dias
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex justify-center mb-6">
                <div className="bg-green-100 rounded-full p-4">
                    <ShieldCheck className="text-green-500 w-12 h-12" />
                </div>
            </div>
            <p className="text-gray-700 text-lg mb-4">
              Se você não amar, devolvemos 100% do seu dinheiro. Simples assim.
            </p>
            <p className="text-gray-700 text-lg mb-6">
              Experimente o eBook por até 30 dias. Se não ficar satisfeita, basta enviar um email e devolvemos integralmente o valor pago, sem perguntas.
            </p>
            <p className="text-green-600 font-bold text-lg">
              Risco zero para você. Toda a confiança no nosso produto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
