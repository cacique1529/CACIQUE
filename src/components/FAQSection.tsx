import React, { useState } from 'react';

const FAQSection: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    {
      question: 'E se meu bebê não gostar das receitas?',
      answer:
        'Não tem problema 🙂. As receitas são pensadas para cada fase de desenvolvimento, respeitando texturas e sabores. Além disso, o método inclui alternativas e sugestões para bebês seletivos. Sempre haverá uma opção que se adapta ao paladar do seu filho.',
    },
    {
      question: 'Não tenho tempo... será que vou conseguir aplicar?',
      answer:
        'Sim! Esse é justamente o objetivo do método. Você não precisa planejar nada, porque os cardápios já estão prontos e as receitas levam menos de 15 minutos para preparar. É mais rápido do que ficar pesquisando no Google.',
    },
    {
      question: 'Preciso ser uma ótima cozinheira para aplicar?',
      answer:
        'De jeito nenhum! Todas as receitas são simples, práticas e com ingredientes fáceis de encontrar. Mesmo que você nunca tenha feito nada elaborado, vai conseguir preparar tudo sem complicação.',
    },
    {
      question: 'E se eu não souber por onde começar a introdução alimentar?',
      answer:
        'O guia já traz o passo a passo organizado por idade. Basta abrir e seguir. Você vai saber exatamente o que oferecer em cada fase, sem achismos e sem medo de errar.',
    },
    {
      question: 'Esse método substitui uma consulta com nutricionista?',
      answer:
        'Não 🙂. O Método Mamãe Tranquila é um guia prático, validado por especialista, para ajudar no dia a dia. Ele não substitui acompanhamento médico individualizado. Mas sim, vai dar clareza, segurança e praticidade para as refeições do seu bebê.',
    },
    {
      question: 'Como vou receber o material depois da compra?',
      answer:
        'Logo após a confirmação do pagamento, você recebe tudo no seu e-mail em poucos minutos. É acesso imediato, sem espera.',
    },
    {
      question: 'E se eu comprar e não gostar?',
      answer:
        'Você não corre risco nenhum. Se em até 7 dias achar que o material não é para você, basta enviar um e-mail e devolvemos 100% do valor pago. Simples assim.',
    },
  ];

  const toggle = (index: number) => {
    if (open === index) {
      return setOpen(null);
    }
    setOpen(index);
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Perguntas Frequentes</h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 py-4">
              <button
                onClick={() => toggle(index)}
                className="flex justify-center items-center w-full text-lg font-semibold text-gray-800 focus:outline-none gap-2"
              >
                <span>{faq.question}</span>
                <span>{open === index ? '-' : '+'}</span>
              </button>
              {open === index && (
                <div className="mt-4 text-gray-600">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-12">
            <a 
                href="https://www.ggcheckout.com/checkout/v2/GoKwmdXgZJbM9mNJORoq"
                className="w-full max-w-2xl mx-auto bg-green-400 text-white font-bold text-xl py-4 px-6 rounded-lg shadow-lg hover:bg-green-500 transition-transform transform hover:scale-105 text-center inline-block"
            >
                QUERO TRANSFORMAR A ALIMENTAÇÃO DO BEBÊ!
            </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
