import React from 'react';
import { useTranslation } from 'react-i18next';

const PathCard = ({ title, description, isCentral }) => {
  const { t } = useTranslation();
  return (
    <div
      className={`relative transition-transform duration-500 ${
        isCentral ? "transform -translate-y-8" : ""
      }`}
    >
      <div
        className={`relative p-8 rounded-3xl text-center h-[34rem] w-[20rem] flex flex-col justify-center items-center transition-all duration-300

    hover:scale-105 hover:shadow-2xl hover:border-lime-500 bg-white shadow-lg border-2 border-transparent
  `}
      >
        {/* {isCentral && (
                                    <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-lime-200 to-green-100 blur-2xl opacity-70 -z-10"></div>
                                )} */}
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-gray-600 max-w-xs mx-auto">{description}</p>
        <button className="mt-6 bg-green-500 text-white font-semibold py-2 px-8 rounded-full">
          {t("paths.cta")}
        </button>
        <style>{`
          .group\/card:hover {
            transform: scale(1.045);
            box-shadow: 0 12px 40px 0 rgba(34, 197, 94, 0.18),
              0 2px 8px 0 rgba(0, 0, 0, 0.08);
            border: 2px solid #22c55e !important;
          }
        `}</style>
      </div>
    </div>
  );
};

export const DevelopmentPathsSection = () => {
  const { t } = useTranslation();

  const paths = [
    {
      title: t("paths.card1_title"),
      description: t("paths.card1_desc"),
    },
    {
      title: t("paths.card2_title"),
      description: t("paths.card2_desc"),
    },
    {
      title: t("paths.card3_title"),
      description: t("paths.card3_desc"),
    },
  ];

  return (
    <section className="bg-white py-40 mt-12 relative overflow-hidden">
      {/* Vòng tròn đồng tâm xanh lá mờ */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
        <div className="w-[1200px] h-[1200px] rounded-full border-2 border-lime-200 opacity-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="w-[900px] h-[900px] rounded-full border-2 border-lime-300 opacity-30 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="w-[650px] h-[650px] rounded-full border-2 border-lime-400 opacity-40 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="w-[400px] h-[400px] rounded-full border-2 border-lime-500 opacity-60 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      <div className="container mx-auto flex flex-col items-center justify-center text-center relative z-10 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
          {t("paths.title")}
        </h2>
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center max-w-6xl w-full">
            <div className="relative flex justify-center">
              <PathCard
                title={paths[0].title}
                description={paths[0].description}
                isCentral={false}
              />
            </div>
            <div className="relative flex justify-center z-10">
              <PathCard
                title={paths[1].title}
                description={paths[1].description}
                isCentral={true}
              />
            </div>
            <div className="relative flex justify-center">
              <PathCard
                title={paths[2].title}
                description={paths[2].description}
                isCentral={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};