
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchNewsDetail } from '@/learnerApi/newsApi';

export default function NewsDetailsPage() {
  const { id } = useParams();
  const [news, setNews] = useState<any | null>(null);

  useEffect(() => {
    if (id) fetchNewsDetail(Number(id)).then(setNews);
  }, [id]);


  // Hàm render block content dạng JSONB
  const renderNewsContent = (content: any) => {
    if (!Array.isArray(content)) return null;
    return content.map((block, idx) => {
      switch (block.type) {
        case 'heading':
          if (block.level === 1) return <h1 key={idx} className="text-3xl font-bold my-4">{block.text}</h1>;
          if (block.level === 2) return <h2 key={idx} className="text-2xl font-bold my-3">{block.text}</h2>;
          if (block.level === 3) return <h3 key={idx} className="text-xl font-semibold my-2">{block.text}</h3>;
          return <h4 key={idx} className="text-lg font-semibold my-2">{block.text}</h4>;
        case 'paragraph':
          return <p key={idx} className="my-2 text-gray-800 leading-relaxed">{block.text}</p>;
        case 'image':
          return <div key={idx} className="my-4 flex flex-col items-center"><img src={block.src} alt={block.caption || ''} className="rounded max-h-96" /><div className="text-gray-500 text-sm mt-1">{block.caption}</div></div>;
        case 'list':
          if (block.style === 'number')
            return <ol key={idx} className="list-decimal ml-6 my-2">{block.items.map((item: string, i: number) => <li key={i}>{item}</li>)}</ol>;
          return <ul key={idx} className="list-disc ml-6 my-2">{block.items.map((item: string, i: number) => <li key={i}>{item}</li>)}</ul>;
        default:
          return null;
      }
    });
  };

  if (!news) return <div className="p-8">Đang tải...</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <img src={news.image} alt={news.title} className="w-full h-64 object-cover rounded mb-6" />
      <h1 className="text-3xl font-bold text-green-700 mb-4">{news.title}</h1>
      <div className="text-gray-500 mb-2">{news.author} - {new Date(news.created_at).toLocaleDateString()}</div>
      <div className="text-lg text-gray-800 mb-4">{news.summary}</div>
      <div className="prose max-w-none">
        {typeof news.content === 'string'
          ? <div dangerouslySetInnerHTML={{ __html: news.content }} />
          : renderNewsContent(news.content)}
      </div>
    </div>
  );
}
