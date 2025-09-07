import React from 'react';

const VideoSection: React.FC = () => {
  return (
    <section className="bg-creme py-12 px-4 text-center">
      <div className="container mx-auto max-w-2xl">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Veja na prática como tudo funciona:
        </h3>
      </div>
      
      {/* Centered container for the vertical video */}
      <div className="mx-auto max-w-xs sm:max-w-sm">
        {/* 9:16 Aspect Ratio Container */}
        <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/IJMZe7ySC-c"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
