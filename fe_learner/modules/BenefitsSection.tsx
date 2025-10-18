import React from 'react';
import { useTranslation } from 'react-i18next';
import { BenefitItem } from '../components/BenefitItem';
import { HandsOnIcon, CertificationIcon, InsightsIcon, CustomizableIcon } from '../components/Icons';

export const BenefitsSection = () => {
  const { t } = useTranslation();

  const benefitsData = [
    {
      icon: <HandsOnIcon />,
      title: t("benefits.item1_title"),
      description: t("benefits.item1_desc"),
    },
    {
      icon: <CertificationIcon />,
      title: t("benefits.item2_title"),
      description: t("benefits.item2_desc"),
    },
    {
      icon: <InsightsIcon />,
      title: t("benefits.item3_title"),
      description: t("benefits.item3_desc"),
    },
    {
      icon: <CustomizableIcon />,
      title: t("benefits.item4_title"),
      description: t("benefits.item4_desc"),
    },
  ];

  return (
    <section className="py-24 bg-gray-50/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-20">
          {t("benefits.title")}
        </h2>
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-6 items-center">
          <div className="relative flex flex-col gap-12">
            {benefitsData.map((benefit, index) => (
              <div
                key={index}
                className="relative flex justify-between items-center w-full max-w-2xl mx-auto"
                style={{ minHeight: "120px" }}
              >
                {index % 2 === 0 ? (
                  <>
                    <span
                      className="z-0 select-none pointer-events-none text-[60px] md:text-[90px] font-bold text-green-100 opacity-80 drop-shadow-lg"
                      style={{ lineHeight: 1 }}
                    >
                      0{index + 1}
                    </span>
                    <div className="relative z-10 w-[80%]">
                      <BenefitItem {...benefit} />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative z-10 w-[80%]">
                      <BenefitItem {...benefit} />
                    </div>
                    <span
                      className="z-0 select-none pointer-events-none text-[60px] md:text-[90px] font-bold text-green-100 opacity-80 drop-shadow-lg"
                      style={{ lineHeight: 1 }}
                    >
                      0{index + 1}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="relative h-[550px] hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1567954970774-58d6ce8c47e0?q=80&w=1287&auto=format&fit=crop"
              alt="Industrial building"
              className="absolute top-0 right-0 w-[70%] h-full object-cover rounded-3xl shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1170&auto=format&fit=crop"
              alt="Team meeting"
              className="absolute top-8 left-0 w-1/2 rounded-2xl shadow-xl"
            />
            <img
              src="https://images.unsplash.com/photo-1614996492025-886555b88f3a?q=80&w=1170&auto=format&fit=crop"
              alt="Team collaboration"
              className="absolute bottom-8 left-16 w-1/2 rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}