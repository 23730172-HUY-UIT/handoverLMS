import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PhoneIcon } from '../components/Icons';

export const PromoCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(1);
    const { t } = useTranslation();

    const promoSlides = [
        {
          bgColor: 'bg-gray-200',
          content: <div className="text-center p-8">Side Card 1</div>
        },
        {
          bgColor: 'bg-green-500',
          content: (
            <div className="relative w-full h-full text-white p-8 md:p-12 flex flex-col justify-center">
              <div className="absolute top-0 right-0 h-full w-1/3 bg-no-repeat bg-right-bottom" style={{backgroundImage: "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=400&auto=format&fit=crop')", backgroundSize: 'cover', clipPath: 'circle(50% at 100% 50%)'}}></div>
              <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/20 rounded-full"></div>
              </div>
              <div className="relative z-10">
                <h2 className="text-sm font-bold tracking-wider">{t('promo.subtitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mt-2" dangerouslySetInnerHTML={{ __html: t('promo.title') }}></h3>
                <p className="mt-4 max-w-md text-sm">{t('promo.description')}</p>
                <div className="flex items-center gap-6 mt-8">
                  <button className="bg-lime-300 text-green-800 font-bold py-2 px-6 rounded-full">{t('promo.cta')}</button>
                  <div className="flex items-center gap-2">
                    <PhoneIcon />
                    <div>
                      <p className="font-bold text-sm">{t('promo.contact.number')}</p>
                      <p className="text-xs">{t('promo.contact.team')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          bgColor: 'bg-lime-200',
          content: (
              <div className="w-full h-full flex flex-col justify-center items-center p-8">
                  <p className="text-5xl font-bold text-white/50">CO...</p>
                  <button className="mt-4 bg-white/50 text-gray-600 font-bold py-2 px-6 rounded-full">{t('promo.cta')}</button>
              </div>
          )
        },
    ];
  
    return (
        <section className="py-12 relative">
            <div className="w-full overflow-hidden">
                <div className="flex items-center justify-center transition-transform duration-500 ease-in-out" style={{ transform: `translateX(${(1 - currentIndex) * 33.33}%)` }}>
                    {promoSlides.map((slide, index) => (
                        <div key={index} className="flex-shrink-0 w-full md:w-2/3 lg:w-1/2 px-2"
                             style={{
                                 transform: `scale(${currentIndex === index ? 1 : 0.8})`,
                                 transition: 'transform 0.5s ease-in-out',
                                 opacity: currentIndex === index ? 1 : 0.7
                             }}>
                            <div className={`h-80 rounded-3xl overflow-hidden ${slide.bgColor}`}>
                                {slide.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex justify-center gap-2 mt-8">
                {promoSlides.map((_, index) => (
                    <button key={index} onClick={() => setCurrentIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full ${currentIndex === index ? 'bg-gray-800' : 'bg-gray-300'}`}></button>
                ))}
            </div>
        </section>
    );
};