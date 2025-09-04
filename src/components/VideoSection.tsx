import React from 'react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-yellow-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Dicas de Armazenamento de Alimentos para Bebês"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="text-center mt-8 bg-yellow-100 rounded-xl p-6">
            <p className="text-lg text-gray-700 font-medium">
              👆 Tá no preço de banana, mas não é de graça...
            </p>
            <p className="text-gray-600 mt-2">
              Esse super pacote foi feito com muito amor e hoje é só <span className="font-bold text-orange-600">R$19,90</span> 💛
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;