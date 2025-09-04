import React from 'react';
import ImageCarousel from './ImageCarousel';

const TestimonialsSection: React.FC = () => {
  const testimonialImages = [
    'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3985164/pexels-photo-3985164.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3985166/pexels-photo-3985166.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3985167/pexels-photo-3985167.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  return (
    <section className="py-16 px-4 bg-pink-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-pink-600 mb-8 flex items-center">
            💬 O que as mamães estão falando?
          </h2>
          
          <p className="text-lg text-gray-700 mb-8">
            Mais de 10.000 mamães já estão usando o eBook e tendo resultados incríveis!
            Veja o que algumas delas disseram:
          </p>

          <ImageCarousel images={testimonialImages} />

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-gray-800 rounded-xl p-6 text-white">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center mr-3">
                  <span className="text-black font-bold">😊</span>
                </div>
                <span className="text-gray-300 text-sm">12:57</span>
              </div>
              <p className="text-white mb-2">você e seu trabalho</p>
              <p className="text-gray-300 text-sm mb-4">12:58</p>
              <p className="text-white">
                Vou começar agora a implementar essas receitas, são muito úteis
              </p>
              <span className="text-gray-400 text-xs">12:58</span>
            </div>

            <div className="bg-pink-200 rounded-xl p-6">
              <div className="bg-black text-white p-4 rounded-lg mb-4">
                <p className="font-semibold">É por esse trabalho que a gente vê todo nosso esforço</p>
              </div>
              <div className="bg-gray-800 text-white p-4 rounded-lg">
                <p className="text-sm">
                  Olha está adorando várias coisas novas que eu fiz... comidokkkk
                </p>
                <div className="mt-2 bg-gray-600 rounded p-2">
                  <div className="w-full h-32 bg-gray-400 rounded"></div>
                </div>
                <p className="text-blue-300 text-sm mt-2">Ainn que lindo, parabéns e vê isso</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;