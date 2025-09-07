import React from 'react';

const testimonials = [
  'https://i.postimg.cc/wvrJnJ5W/DEPOIMENTO4.jpg',
  'https://i.postimg.cc/Y24y0zPC/DEPOIMENTO5.jpg',
  'https://i.postimg.cc/0rRSysBD/DEPOIMENTO6.jpg',
  'https://i.postimg.cc/DyLjdynV/DEPOIMENTO7.jpg',
  'https://i.postimg.cc/Px0V8DmB/DEPOIMENTO8.jpg',
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-white py-4">
      <div className="container mx-auto px-2 text-center">
        <h2 className="text-4xl font-bold mb-2">
          O que as mamães estão falando 💬
        </h2>
        <p className="text-lg text-gray-600 mb-4">
          Veja o que as mães que aplicaram o método estão dizendo
        </p>
        <div className="relative w-full overflow-x-auto pb-2">
          <div className="flex w-max space-x-4 px-2">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-80">
                <img src={testimonial} alt={`Testimonial ${index + 1}`} className="w-full h-auto rounded-lg shadow-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
