import React, { useEffect, useState } from 'react';
import { fetchAllCourses } from '../../learnerApi/courseApi';
import { useCallback } from 'react';

interface Course {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
  rating?: number;
  views?: number;
  favorite?: boolean;
}



function Carousel({ children }: { children: React.ReactNode }) {
  // Đơn giản hóa, chỉ scroll ngang, có thể thay bằng thư viện thực tế
  return (
    <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-green-200">
      {children}
    </div>
  );
}

export default function CoursesLibraryPage({ onCourseClick }: { onCourseClick: (id: string) => void }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'category' | 'top' | 'trending' | 'favorite'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  //   title: c.title,
  //   image: c.image,
  //   category: c.level || '',
  //   description: c.description,
  //   rating: c.rating,
  //   views: 0,
  //   favorite: false

  // Hàm fetch theo filter
  const fetchCourses = useCallback((filterType: typeof filter) => {
    setLoading(true);
    let url = '/api/courses';
    if (filterType === 'top') url = '/api/courses?sort=rating';
    // Có thể mở rộng cho trending, favorite nếu backend hỗ trợ
    fetchAllCourses()
      .then(data => {
        const mappedData = data.map(item => ({
          id: item.course_id,
          title: item.title,
          image: item.image,
          category: item.level || '',
          description: item.description,
          rating: item.rating,
          views: 0,
          favorite: false
        }));
        setCourses(mappedData);
        setLoading(false);
      })
      .catch(() => {
        setError('Không thể tải danh sách khóa học');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (filter === 'top') {
      fetchCourses('top');
    } else {
      fetchCourses('all');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const categories = Array.from(new Set(courses.map(c => c.category)));

  let filteredCourses = courses;
  if (filter === 'category' && selectedCategory) {
    filteredCourses = courses.filter(c => c.category === selectedCategory);
  } else if (filter === 'top') {
    // Đã lấy từ backend, không cần sort lại
  } else if (filter === 'trending') {
    filteredCourses = [...courses].sort((a, b) => (b.views || 0) - (a.views || 0));
  } else if (filter === 'favorite') {
    filteredCourses = courses.filter(c => c.favorite);
  }

  if (loading) return <div className="p-8 text-center">Đang tải...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-lime-50 to-white py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-green-700 text-center">Thư viện khóa học</h1>
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <button onClick={() => { setFilter('all'); setSelectedCategory(''); }} className={`px-5 py-2 rounded-full font-semibold border ${filter==='all'?'bg-green-500 text-white border-green-500':'bg-white text-green-700 border-green-200 hover:bg-green-50'}`}>Tất cả</button>
        <button onClick={() => setFilter('top')} className={`px-5 py-2 rounded-full font-semibold border ${filter==='top'?'bg-green-500 text-white border-green-500':'bg-white text-green-700 border-green-200 hover:bg-green-50'}`}>Rating cao</button>
        <button onClick={() => setFilter('trending')} className={`px-5 py-2 rounded-full font-semibold border ${filter==='trending'?'bg-green-500 text-white border-green-500':'bg-white text-green-700 border-green-200 hover:bg-green-50'}`}>Trending</button>
        <button onClick={() => setFilter('favorite')} className={`px-5 py-2 rounded-full font-semibold border ${filter==='favorite'?'bg-green-500 text-white border-green-500':'bg-white text-green-700 border-green-200 hover:bg-green-50'}`}>Yêu thích</button>
        <div className="relative">
          <select value={selectedCategory} onChange={e => { setFilter('category'); setSelectedCategory(e.target.value); }} className="px-5 py-2 rounded-full font-semibold border bg-white text-green-700 border-green-200 hover:bg-green-50">
            <option value="">Chủ đề</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div key={course.id} className="bg-white rounded-xl shadow p-4 flex flex-col items-center cursor-pointer hover:shadow-lg transition" onClick={() => onCourseClick(course.id)}>
            <img src={course.image} alt={course.title} className="w-40 h-40 object-cover rounded mb-3" />
            <div className="font-bold text-lg mb-1 text-green-700">{course.title}</div>
            <div className="text-gray-600 text-sm mb-2 line-clamp-2">{course.description}</div>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded mt-1">{course.category}</span>
            {course.rating !== undefined && <span className="text-xs ml-2 text-yellow-500">★ {course.rating}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
