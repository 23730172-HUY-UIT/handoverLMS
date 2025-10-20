import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayIcon } from './Icons';

interface NewsCardProps {
  image: string;
  title: string;
  description: string;
  id: number;
}

export const NewsCard: React.FC<NewsCardProps> = ({ image, title, description, id }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/news/${id}`);
  };
  return (
    <div className="relative rounded-2xl overflow-hidden group w-full h-96 shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white w-full">
        <h3 className="text-xl font-bold text-lime-300">{title}</h3>
        <p className="mt-2 text-sm opacity-90 leading-relaxed">{description}</p>
        <button
          aria-label={`Xem chi tiết: ${title}`}
          className="absolute bottom-6 right-6 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:bg-white/40 transition-colors"
          onClick={handleClick}
        >
          <PlayIcon />
        </button>
      </div>
    </div>
  );
};