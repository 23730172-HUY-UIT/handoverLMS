import React, { useState, useEffect } from 'react';

const coverflowSlides = [
  {
    img: 'https://img.freepik.com/free-vector/business-presentation-concept-illustration_114360-7464.jpg',
    alt: 'slide1',
  },
  {
    img: 'https://img.freepik.com/free-vector/green-business-presentation-concept_114360-7464.jpg',
    alt: 'slide2',
  },
  {
    img: 'https://img.freepik.com/free-vector/office-building-concept-illustration_114360-7465.jpg',
    alt: 'slide3',
  },
];

function CoverflowCarousel() {
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % 3), 4000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative flex justify-center items-start h-[420px] w-[95%] mx-auto select-none" style={{ perspective: '2000px' }}>
        {coverflowSlides.map((slide, idx) => {
          let style = 'absolute left-1/2';
          let custom = {};
          let innerClass =
            'w-full h-full flex items-start justify-center overflow-hidden transition-all duration-400';
          if (idx === current) {
            style += ' z-20';
            custom = {
              transform: 'translate(-50%,32px) scale(1.18)', // nhích xuống, scale lớn hơn
              boxShadow:
                '0 8px 40px 0 rgba(34,197,94,0.10), 0 2px 24px 0 rgba(0,0,0,0.10), 0 0 0 8px rgba(34,197,94,0.06)',
              borderRadius: '2.5rem',
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(224,242,254,0.7) 100%)',
              border: '1.5px solid rgba(34,197,94,0.18)',
              backdropFilter: 'blur(12px) saturate(1.2)',
              WebkitBackdropFilter: 'blur(12px) saturate(1.2)',
              transition: 'all 0.5s cubic-bezier(.4,1.2,.3,1)',
            };
            innerClass +=
              ' shadow-xl rounded-[2.5rem] ring-2 ring-green-100 bg-gradient-to-br from-white/60 to-green-50/60 border border-white/30';
          } else if ((idx + 1) % 3 === current) {
            style += ' z-10';
            custom = {
              transform: 'translate(-110%,0) scale(0.92) rotateY(14deg)',
              opacity: 0.7,
              borderRadius: '2.5rem',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(224,242,254,0.5) 100%)',
              boxShadow: '0 2px 12px 0 rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.10)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              transition: 'all 0.5s cubic-bezier(.4,1.2,.3,1)',
            };
            innerClass += ' rounded-[2.5rem]';
          } else {
            style += ' z-10';
            custom = {
              transform: 'translate(10%,0) scale(0.92) rotateY(-14deg)',
              opacity: 0.7,
              borderRadius: '2.5rem',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(224,242,254,0.5) 100%)',
              boxShadow: '0 2px 12px 0 rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.10)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              transition: 'all 0.5s cubic-bezier(.4,1.2,.3,1)',
            };
            innerClass += ' rounded-[2.5rem]';
          }
          return (
            <div
              key={idx}
              className={style}
              style={{ width: '62vw', maxWidth: 900, minWidth: 320, height: 340, top: 0, ...custom }}
            >
              <div className={innerClass}>
                <img
                  src={slide.img}
                  alt={slide.alt}
                  className="object-cover w-full h-full transition-all duration-400"
                  style={{ borderRadius: '2.5rem' }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center gap-2 mt-8">
        {coverflowSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2.5 h-2.5 rounded-full border border-green-200 shadow-sm transition-all duration-300 ${current === idx ? 'bg-green-500 scale-125' : 'bg-gray-200 hover:bg-green-100'}`}
            aria-label={`Chuyển đến slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default CoverflowCarousel;
