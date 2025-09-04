import React, { useEffect, useRef } from 'react';

interface ImageCarouselProps {
  images: string[];
  autoScroll?: boolean;
  speed?: number;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ 
  images, 
  autoScroll = true, 
  speed = 2000 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoScroll || !scrollRef.current) return;

    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    const scroll = () => {
      scrollAmount += 1;
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
    };

    const interval = setInterval(scroll, 20);

    return () => clearInterval(interval);
  }, [autoScroll]);

  return (
    <div className="relative">
      <div 
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.concat(images).map((image, index) => (
          <div 
            key={index}
            className="flex-shrink-0 w-64 h-48 bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img 
              src={image}
              alt={`Imagem ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      
      {/* Gradient overlays for smooth edges */}
      <div className="absolute left-0 top-0 w-8 h-full bg-gradient-to-r from-gray-50 to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-8 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default ImageCarousel;