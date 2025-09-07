import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';

// import required modules
import { Autoplay } from 'swiper/modules';

const images = [
  'https://i.postimg.cc/6p1kkZNg/EX1.jpg',
  'https://i.postimg.cc/nLjypLFz/EX2.jpg',
  'https://i.postimg.cc/NFYS6719/EX3.jpg',
  'https://i.postimg.cc/pdwgTtrB/EX4.jpg',
  'https://i.postimg.cc/MT1gfrjJ/EX5.jpg',
  'https://i.postimg.cc/59qZxTVw/EX6.jpg',
  'https://i.postimg.cc/15v2FF4X/EX7.jpg',
  'https://i.postimg.cc/mghqyrFw/EX8.jpg',
];

const EbookPeekSection: React.FC = () => {
  return (
    <section className="bg-creme py-16">
      <div className="container mx-auto text-center overflow-hidden">
        <h2 className="text-4xl font-bold mb-4">Veja por dentro do eBook!</h2>
        <p className="text-lg text-gray-600 mb-12">
          Arraste para o lado e veja um pouco do que você vai receber
        </p>
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={'auto'}
          spaceBetween={30}
          centeredSlides={true}
          className="mySwiper"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} style={{ width: '320px' }}>
              <img src={image} alt={`Ebook page ${index + 1}`} className="w-full h-auto rounded-lg shadow-lg" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default EbookPeekSection;
