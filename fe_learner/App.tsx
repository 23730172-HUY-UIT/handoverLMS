import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams
} from 'react-router-dom';
import Header from './modules/Header';
import { Footer } from './modules/Footer';
import CoursesLibraryPage from './pages/user/CoursesLibraryPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HeroPage from './pages/HeroPage';
import ProfilePage from './pages/user/ProfilePage';
import CourseDetailPage from './pages/user/CourseDetailPage';
import HomePage from './pages/user/HomePage';
import LearningPage from './pages/user/LearningPage';
import NewsDetailsPage from './pages/user/NewsDetailsPage';
import NewsListPage from './pages/user/NewsListPage';

function CoursesLibraryPageWithNavigate() {
  const navigate = useNavigate();
  return <CoursesLibraryPage onCourseClick={(courseId) => navigate(`/courses/${courseId}`)} />;
}

export default function App() {
  const [user, setUser] = useState<{ email: string; name?: string; role?: string } | null>(null);
  const navigate = useNavigate();

  console.log('App render, user:', user);
  // Đọc user từ localStorage khi load lại trang
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const handleLoginSuccess = (userObj: any) => {
    setUser(userObj);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {user && <Header user={user} onLogout={handleLogout} />}
      <div className="flex-1">
        <Routes>
          {/* Nếu chưa đăng nhập, chỉ cho phép truy cập HeroPage tại '/' và các route khác đều chuyển về '/' */}
          <Route path='/login' element={user ? <Navigate to='/' /> : <LoginPage onLoginSuccess={handleLoginSuccess} />} />
          <Route path='/register' element={user ? <Navigate to='/' /> : <RegisterPage />} />
          {!user ? (
            <>
              <Route path="/" element={
                <HeroPage
                  onLoginClick={() => navigate('/login')}
                  onRegisterClick={() => navigate('/register')}
                />
              } />
              <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<HomePage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/courses" element={<CoursesLibraryPageWithNavigate />} />
              <Route path="/courses/:courseId" element={<CourseDetailPageWrapper user={user} />} />
              <Route path="/learning/:courseId/:lessonId" element={<LearningPageWrapper user={user} />} />
              <Route path="/news/:id" element={<NewsDetailsPage />} />
              <Route path="/news" element={<NewsListPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

// Wrapper cho CourseDetailPage để lấy courseId từ URL và điều hướng lesson
function CourseDetailPageWrapper({ user }: { user: any }) {
  const { courseId } = useParams();
  const navigate = useNavigate();
  return (
    <CourseDetailPage
      courseId={courseId as string}
      onBack={() => navigate('/courses')}
      onLessonClick={(lessonId) => navigate(`/learning/${courseId}/${lessonId}`)}
    />
  );
}

// Wrapper cho LearningPage để lấy courseId, lessonId từ URL
function LearningPageWrapper({ user }: { user: any }) {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  return (
    <LearningPage
      courseId={courseId as string}
      lessonId={lessonId as string}
      user={{ name: user?.name || user?.email || '', avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user?.name || user?.email || '') }}
      onBack={() => navigate(`/courses/${courseId}`)}
    />
  );
}
