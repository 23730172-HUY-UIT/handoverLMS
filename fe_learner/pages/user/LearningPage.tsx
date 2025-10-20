import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MarkdownPreview from "@uiw/react-markdown-preview";
import { BACKEND_URL } from "@/learnerApi/config";
import { fetchCourseDetail } from "@/learnerApi/courseApi";
import { fetchLessonContent } from "@/learnerApi/lessonApi";
import DOMPurify from "dompurify";

interface LearningPageProps {
  courseId: string;
  lessonId: string;
  user: { name: string; avatar: string };
  onBack: () => void;
}

const LearningPage: React.FC<LearningPageProps> = ({
  courseId,
  lessonId,
  user,
  onBack,
}) => {
  const [course, setCourse] = useState<any>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lessonContent, setLessonContent] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([fetchCourseDetail(courseId), fetchLessonContent(lessonId)])
      .then(([courseData, lessonContentData]) => {
        setCourse(courseData);
        // Tìm lesson hiện tại
        let foundLesson = null;
        for (const mod of courseData.modules) {
          const lesson = mod.lessons.find(
            (l: any) => l.id.toString() === lessonId.toString()
          );
          if (lesson) {
            foundLesson = { ...lesson, moduleTitle: mod.title };
            break;
          }
        }
        setCurrentLesson(foundLesson);
        setLessonContent(lessonContentData);
        setLoading(false);
      })
      .catch((err) => {
        setError("Không thể tải dữ liệu khoá học hoặc bài học");
        setLoading(false);
      });
  }, [courseId, lessonId]);

  if (loading) return <div className="p-8 text-center">Đang tải...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!course || !currentLesson)
    return (
      <div className="p-8 text-center text-red-600">Không tìm thấy bài học</div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 border-b bg-lime-50">
        <div className="text-2xl font-bold text-green-700">{course.title}</div>
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="font-semibold text-gray-700">{user.name}</span>
          <button
            onClick={onBack}
            className="ml-4 text-green-700 hover:underline"
          >
            Thoát
          </button>
        </div>
      </header>
      {/* Main layout */}
      <div className="flex flex-1">
        {/* Main learning area */}
        <main className="flex-1 p-8 flex flex-col gap-6 max-w-3/4">
          {/* Video/Slide/PDF */}
          <div
            className="bg-black rounded-lg aspect-video mb-4 min-h-[480px] flex flex-col justify-stretch items-stretch overflow-hidden p-0"
            style={{ height: "640px", padding: 0 }}
          >
            {lessonContent && lessonContent.video_url ? (
              <video
                controls
                className="w-full h-full rounded-lg"
                style={{ height: "100%", width: "100%" }}
              >
                <source src={lessonContent.video_url} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ video.
              </video>
            ) : lessonContent && lessonContent.slide_url ? (
              lessonContent.slide_url.endsWith(".pptx") ? (
                <iframe
                  src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
                    window.location.origin + lessonContent.slide_url
                  )}`}
                  title="PPTX Slide"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                    background: "white",
                  }}
                  allowFullScreen
                />
              ) : (
                <iframe
                  src={
                    lessonContent.slide_url.startsWith("/uploads")
                      ? `${BACKEND_URL}${lessonContent.slide_url}`
                      : lessonContent.slide_url
                  }
                  title="Slide"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                    background: "white",
                  }}
                  allowFullScreen
                />
              )
            ) : lessonContent && lessonContent.pdf_url ? (
              <iframe
                src={
                  lessonContent.pdf_url.startsWith("/uploads")
                    ? `${BACKEND_URL}${lessonContent.pdf_url}`
                    : lessonContent.pdf_url
                }
                title="PDF"
                style={{
                  width: "100%",
                  height: "100%",
                  border: 0,
                  background: "white",
                }}
                allowFullScreen
              />
            ) : (
              <span className="text-white text-lg">
                Không có video/slide/pdf cho bài học này
              </span>
            )}
          </div>
          {/* Hướng dẫn học tập */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2 text-green-700">
              {currentLesson.title}
            </h2>
            <div className="text-gray-700 mb-2">
              Thuộc module: <b>{currentLesson.moduleTitle}</b>
            </div>
            <div className="text-gray-800 ">
              {lessonContent && lessonContent.content ? (
                <div
                  className="prose max-w-none text-gray-900"
                  style={{ listStyleType: "decimal", marginLeft: "1.5rem" }}
                  dangerouslySetInnerHTML={
                    {
                      __html: DOMPurify.sanitize(lessonContent.content),
                    } as { __html: string }
                  }
                />
              ) : (
                <i>Không có nội dung cho bài học này.</i>
              )}
            </div>
          </div>
        </main>
        {/* Sidebar modules/lessons */}
        <aside className="w-96 border-l bg-gray-50 p-6 overflow-y-auto">
          <h3 className="text-lg font-bold mb-4 text-green-700">
            Nội dung khoá học
          </h3>
          <div className="space-y-6">
            {course.modules.map((mod: any) => (
              <div key={mod.id}>
                <div className="font-semibold text-gray-800 mb-2">
                  {mod.title}
                </div>
                <ul className="space-y-1">
                  {mod.lessons.map((lesson: any) => (
                    <li key={lesson.id}>
                      <button
                        className={`w-full text-left px-3 py-2 rounded transition font-medium ${
                          lesson.id.toString() === lessonId.toString()
                            ? "bg-green-100 text-green-700"
                            : "hover:bg-lime-100"
                        }`}
                        onClick={() =>
                          navigate(`/learning/${courseId}/${lesson.id}`)
                        }
                      >
                        {lesson.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LearningPage;
