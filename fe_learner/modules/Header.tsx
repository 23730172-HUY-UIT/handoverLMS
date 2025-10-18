import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import { useNavigate } from 'react-router-dom';
import { SearchIcon, LoginArrowIcon, UserIcon } from '../components/Icons';
import UserProfile from './UserProfile';


interface HeaderProps {
  user?: { email: string; name?: string; role?: string } | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const { t } = useTranslation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { key: 'home', href: '/' },
    { key: 'library', href: '/courses' },
    { key: 'paths', href: '#' },
    { key: 'about', href: '#' }
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === 'vn' ? 'en' : 'vn';
    i18n.changeLanguage(newLang);
  };

  const handleNavigate = (page: 'home' | 'profile' | 'courses-library' | 'admin-courses') => {
    if (page === 'home') navigate('/');
    else if (page === 'courses-library') navigate('/courses');
    else if (page === 'profile') navigate('/profile');
    else if (page === 'admin-courses') navigate('/admin/courses');
  };

  const handleNavClick = (key: string) => {
    if (key === 'home') navigate('/');
    else if (key === 'library') navigate('/courses');
    // Thêm các điều hướng khác nếu cần
  };

  const handleLogoutClick = () => {
    setIsProfileOpen(false);
    onLogout();
  };

  // Hàm đóng modal và điều hướng
  const handleProfileNavigate = (page: 'home' | 'profile' | 'admin-courses') => {
    setIsProfileOpen(false);
    handleNavigate(page);
  };

  return (
    <header className="py-4 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto flex justify-between items-center">
        <h1 onClick={() => navigate('/')} className="text-4xl font-bold text-gray-900 cursor-pointer">elite</h1>
        <nav className="hidden lg:flex items-center gap-8 text-gray-700 font-semibold">
          {navLinks.map(link => (
            <a
              href={link.href}
              key={link.key}
              onClick={e => {
                e.preventDefault();
                handleNavClick(link.key);
              }}
              className="hover:text-green-600 cursor-pointer"
              title={t(`header.nav.${link.key}`)}
            >
              {t(`header.nav.${link.key}`)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input type="text" placeholder={t('header.searchPlaceholder')} className="bg-white/50 border border-gray-300 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-green-400" />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center text-white">
              <SearchIcon />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleLanguage} className="w-10 h-10 rounded-full border-2 border-gray-400 text-gray-600 font-bold text-sm">
              {i18n.language?.toUpperCase()}
            </button>
            {Boolean(user) ? (
              <div className="relative">
                <button
                  className="w-10 h-10 rounded-full bg-gray-200 border-2 border-gray-400 flex items-center justify-center"
                  onClick={() => setIsProfileOpen((v) => !v)}
                  aria-label="Open profile menu"
                >
                  <UserIcon className="h-6 w-6 text-gray-600" />
                </button>
                {isProfileOpen && (
                  <div className="absolute top-full right-0 mt-2 z-20">
                    <UserProfile
                      onLogout={handleLogoutClick}
                      onNavigate={handleProfileNavigate}
                      user={user}
                    />
                  </div>
                )}
              </div>
            ) : (
              <span className="text-gray-500 text-sm">{t('header.login')}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;

