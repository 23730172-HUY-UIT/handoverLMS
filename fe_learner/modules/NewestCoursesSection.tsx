
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRightIcon } from '../components/Icons';
import { fetchAllCourses } from '../learnerApi/courseApi';
import { useNavigate } from 'react-router-dom';
import { CourseCard } from '@/components/CourseCard';

interface Course {
  id:string;
  title: string;
  image: string;
  description: string;
  rating: number;
}

export const NewestCoursesSection = () => {
  const { t } = useTranslation();
  const [courses, setCourses] = useState<Course[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllCourses()
      .then(data => {
        const mapped = data.map ((item: any)   => ({ 
          ...item,
          id: item.course_id
        }));
        const sorted = [...mapped].sort((a, b) => (b.rating || 0) - (a.rating || 0));
        setCourses(sorted.slice(0, 6));
      })
      .catch(() => setCourses([]));
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
          {t('newestCourses.title') || 'Khóa học nổi bật'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="hover:-translate-y-2 transition-transform duration-300 cursor-pointer" onClick={() => navigate(`/courses/${course.id}`)}>
              <CourseCard {...course} />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            className="inline-flex items-center gap-3 text-lg font-semibold text-gray-800 border border-gray-300 rounded-full py-3 px-6 hover:bg-gray-100 transition-colors"
            onClick={() => navigate('/courses')}
          >
            {t('newestCourses.viewAll') || 'View All'}
            <span className="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
              <ArrowUpRightIcon />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};