import React from 'react';
import { useTranslation } from 'react-i18next';

export const UnlockPotentialSection = () => {
  const { t } = useTranslation();
  
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="bg-gradient-to-br from-lime-200/60 to-green-200/60 rounded-3xl text-center py-20 px-8 relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/30 rounded-full"></div>
          <div className="absolute -bottom-16 -right-4 w-56 h-56 bg-white/30 rounded-full"></div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
            {t('unlock.title1')}
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight mt-2">
            {t('unlock.title2')}
          </h3>
          <button className="mt-8 bg-green-500 text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl">
            {t('unlock.cta')}
          </button>
        </div>
      </div>
    </section>
  );
};