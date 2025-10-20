import React, { useEffect, useState } from "react";
import { fetchCourseDetail } from "../../learnerApi/courseApi";

interface CourseDetailPageProps {
  courseId: string;
  onBack: () => void;
}
interface CourseDetailPageProps {
  courseId: string;
  onBack: () => void;
  onLessonClick?: (lessonId: string) => void;
}

const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  courseId,
  onBack,
  onLessonClick,
}) => {
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchCourseDetail(courseId)
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Course not found or server error");
        setLoading(false);
      });
  }, [courseId]);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!course)
    return <div className="p-8 text-center text-red-600">No data</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-lime-50 to-white py-8 px-4">
      <button onClick={onBack} className="mb-6 text-green-700 hover:underline">
        ← Back to Library
      </button>
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl lg:max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          <img
            src={course.image}
            alt={course.title}
            className="w-full max-w-xs lg:w-80 h-64 object-cover rounded-lg mx-auto lg:mx-0"
          />
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-bold mb-2 text-green-700">
              {course.title}
            </h1>
            <div className="text-lg text-gray-700 mb-2">{course.subtitle}</div>
            <div className="flex flex-wrap gap-2 mb-2">
              {course.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4 flex-wrap mb-2 text-sm text-gray-600">
              <span>
                Level: <b>{course.level}</b>
              </span>
              <span>
                Duration: <b>{course.duration}</b>
              </span>
              <span>
                Effort: <b>{course.effort}</b>
              </span>
              <span>
                Language: <b>{course.language}</b>
              </span>
              {course.certificate && (
                <span className="text-green-700 font-semibold">
                  Certificate
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-500 font-bold">
                ★ {course.rating}
              </span>
              <span className="text-gray-500">
                ({course.ratingCount} reviews)
              </span>
            </div>
            <button className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition mt-2">
              Enroll Now
            </button>
          </div>
        </div>

        {/* Description & Outcomes */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">About this course</h2>
          <p className="mb-4 text-gray-800">{course.description}</p>
          <h3 className="font-semibold mb-1">What you'll learn</h3>
          <ul className="list-disc list-inside mb-2 text-gray-700">
            {course.outcomes.map((o: string, i: number) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            {course.skills.map((skill: string) => (
              <span
                key={skill}
                className="bg-lime-100 text-green-700 px-2 py-1 rounded text-xs font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Modules & Lessons */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Course Content</h2>
          <div className="space-y-4">
            {course.modules.map((module: any) => (
              <div key={module.id} className="border rounded-lg p-4 bg-gray-50">
                <div className="font-bold text-green-700 mb-2">
                  {module.title}
                </div>
                <ul>
                  {module.lessons.map((lesson: any) => (
                    <li
                      key={lesson.id}
                      className="flex justify-between items-center py-1 border-b last:border-b-0 cursor-pointer hover:bg-lime-50"
                      onClick={() =>
                        onLessonClick && onLessonClick(lesson.id.toString())
                      }
                    >
                      <span className="text-green-700 font-medium">
                        {lesson.title}
                      </span>
                      <span className="text-gray-500 text-xs">
                        {lesson.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Instructor */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Instructor</h2>
          <div className="flex items-center gap-4">
            <img
              src={course.instructor?.avatar}
              alt={course.instructor?.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <div className="font-bold text-green-700">
                {course.instructor?.name}
              </div>
              <div className="text-gray-600 text-sm mb-1">
                {course.instructor?.title}
              </div>
              <div className="text-gray-700 text-sm">
                {course.instructor?.bio}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Learner Reviews</h2>
          <div className="space-y-2">
            {course.reviews.map((r: any, i: number) => (
              <div
                key={i}
                className="bg-gray-100 rounded p-3 flex items-center gap-3"
              >
                <span className="font-bold text-green-700">{r.user}</span>
                <span className="text-yellow-500">{"★".repeat(r.rating)}</span>
                <span className="text-gray-700 text-sm">{r.comment}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {course.faqs.map((faq: any, i: number) => (
              <div key={i} className="bg-gray-50 rounded p-3">
                <div className="font-semibold text-green-700">Q: {faq.q}</div>
                <div className="text-gray-700">A: {faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
{
  /* Reviews */
}
//       <div className="mb-8">
//         <h2 className="text-xl font-bold mb-2">Learner Reviews</h2>
//         <div className="space-y-2">
//           {course.reviews.map((r, i) => (
//             <div key={i} className="bg-gray-100 rounded p-3 flex items-center gap-3">
//               <span className="font-bold text-green-700">{r.user}</span>
//               <span className="text-yellow-500">{'★'.repeat(r.rating)}</span>
//               <span className="text-gray-700 text-sm">{r.comment}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FAQ */}
//       <div className="mb-8">
//         <h2 className="text-xl font-bold mb-2">Frequently Asked Questions</h2>
//         <div className="space-y-2">
//           {course.faqs.map((faq, i) => (
//             <div key={i} className="bg-gray-50 rounded p-3">
//               <div className="font-semibold text-green-700">Q: {faq.q}</div>
//               <div className="text-gray-700">A: {faq.a}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   </div>
//   // );
// }
