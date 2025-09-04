import React from 'react';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import AboutSection from './components/AboutSection';
import PreviewSection from './components/PreviewSection';
import TestimonialsSection from './components/TestimonialsSection';
import BonusSection from './components/BonusSection';
import OfferSection from './components/OfferSection';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-yellow-50">
      <Hero />
      <VideoSection />
      <AboutSection />
      <PreviewSection />
      <TestimonialsSection />
      <BonusSection />
      <OfferSection />
    </div>
  );
}

export default App;