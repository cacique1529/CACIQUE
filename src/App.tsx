import React from 'react';
import HeadlineSection from './components/HeadlineSection';
import VideoSection from './components/VideoSection';
import WhatYouGetSection from './components/WhatYouGetSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FearsSection from './components/FearsSection';
import ForWhomSection from './components/ForWhomSection';
import BonusSection from './components/BonusSection';
import EbookPeekSection from './components/EbookPeekSection';
import MethodSection from './components/MethodSection';
import System3SSection from './components/System3SSection';
import GuaranteeSection from './components/GuaranteeSection';
import OfferSection from './components/OfferSection';

const App: React.FC = () => {
  return (
    <div className="App">
      <HeadlineSection />
      <VideoSection />
      <FearsSection />
      <MethodSection />
      <System3SSection />
      <EbookPeekSection />
      <BonusSection />
      <WhatYouGetSection />
      <TestimonialsSection />
      <ForWhomSection />
      <OfferSection />
      <GuaranteeSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default App;
