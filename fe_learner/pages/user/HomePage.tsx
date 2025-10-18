import React from 'react';
import CoverflowCarousel from '../../modules/CoverflowCarousel';
// import { Header } from '../modules/Header';
import { HeroSection } from '../../modules/HeroSection';
import { PromoCarousel } from '../../modules/PromoCarousel';
import { NewsSection } from '../../modules/NewsSection';
import { DevelopmentPathsSection } from '../../modules/DevelopmentPathsSection';
import { NewestCoursesSection } from '../../modules/NewestCoursesSection';
import { BenefitsSection } from '../../modules/BenefitsSection';
import { UnlockPotentialSection } from '../../modules/UnlockPotentialSection';
// import { Footer } from '../modules/Footer';

export default function HomePage() {
  return (
    <div className="bg-white text-gray-800 font-sans overflow-x-hidden">
      {/* Hero section với background gradient và nút */}
      <div className="relative w-full min-h-[520px] flex flex-col items-center justify-center bg-gradient-to-b from-green-200/60 via-lime-50 to-white pb-24">
        <section className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center py-18 md:py-32 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-green-800 mb-6 leading-tight drop-shadow-lg">
            From Learning
            <br />
            to Leading
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            Unlock your potential. Grow with us
          </p>
          <button className="px-10 py-4 border-2 border-green-500 text-green-700 font-bold rounded-full bg-white/80 hover:bg-green-500 hover:text-white transition-colors duration-300 text-lg shadow-md">
            SIGN-UP NOW
          </button>
        </section>
        {/* Carousel coverflow 3 hình */}
        <CoverflowCarousel />
      </div>

      {/* Các section còn lại */}
      <NewsSection />
      <DevelopmentPathsSection />
      <NewestCoursesSection />
      <BenefitsSection />
      <UnlockPotentialSection />
    </div>
  );
}
