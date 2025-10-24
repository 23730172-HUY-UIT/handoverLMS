import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NewsCard } from '../components/NewsCard';
import { fetchAllNews } from '../learnerApi/newsApi';
import { useNavigate } from 'react-router-dom';


interface News {
    id: number;
    title: string;
    summary: string;
    content: string;
    image: string;
    author: string;
    created_at: string;
}

export const NewsSection = () => {
        const { t } = useTranslation();
        const [newsList, setNewsList] = useState<News[]>([]);
        const navigate = useNavigate();

        useEffect(() => {
            fetchAllNews()
                .then(data => {
                    const mapped = data.map((n: any) => ({
                        ...n,
                        id: n.news_id
                    }));
                    // Sắp xếp tin mới nhất lên đầu
                    const sorted = [...mapped].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                        .slice(0, 6);
                    setNewsList(sorted);
                })
                .catch(() => setNewsList([]));
        }, []);

        return (
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
                        {t('news.title') || 'Tin tức mới nhất'}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {newsList.map((news) => (
                            <div key={news.id} className="hover:-translate-y-2 transition-transform duration-300 cursor-pointer" onClick={() => navigate(`/news/${news.id}`)}>
                                <NewsCard image={news.image} title={news.title} description={news.summary} id={news.id} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
};