import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';

// import required modules
import { Autoplay } from 'swiper/modules';

const images = [
  'https://i.postimg.cc/cJ9n2jf7/1.png',
  'https://i.postimg.cc/kX3t0WRH/2.png',
  'https://i.postimg.cc/TYVWfhr3/3.png',
  'https://i.postimg.cc/bY2tVmrb/4.png',
  'https://i.postimg.cc/sxSGBgqK/5.png',
];

const BonusSection: React.FC = () => {
  return (
    <section className="bg-creme py-12 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-brand-pink mb-4">
        <span role="img" aria-label="gift">🎁</span> BÔNUS INCRÍVEIS!
      </h2>
      <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
        Além do eBook completo com mais de 100 receitinhas, você ainda recebe esses bônus incríveis para facilitar ainda mais sua rotina:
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
          <SwiperSlide key={index} style={{ width: '256px' }}>
            <img src={image} alt={`Bonus image ${index + 1}`} className="w-full h-auto rounded-lg shadow-lg" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default BonusSection;
