import React from 'react';
import { useTranslation, Trans } from 'react-i18next';

export const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="text-center py-20 md:py-32">
      <h2 className="text-6xl md:text-8xl font-bold text-gray-800 tracking-tight">
        <Trans i18nKey="hero.title">
          From Learning <br/> to Leading
        </Trans>
      </h2>
      <p className="mt-6 text-gray-600">{t('hero.subtitle')}</p>
      <button className="mt-8 px-8 py-3 border-2 border-green-400 text-green-600 font-bold rounded-full hover:bg-green-400 hover:text-white transition-colors duration-300">
        {t('hero.cta')}
      </button>
    </section>
  );
};