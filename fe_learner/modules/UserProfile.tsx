import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserIcon, CameraIcon } from '../components/Icons';
import { logout } from '../learnerApi/userApi';

interface UserProfileProps {
    onLogout: () => void;
    onNavigate: (page: 'home' | 'profile' | 'admin-courses') => void;
    user?: { email: string; name?: string; role?: string } | null;
}

const UserProfile: React.FC<UserProfileProps> = ({ onLogout, onNavigate, user }) => {
    const { t } = useTranslation();
    const handleLogout = () => {
        logout();
        onLogout();
    };
    return (
        <div className="w-80 rounded-3xl shadow-2xl bg-gradient-to-b from-green-300 to-green-100 p-6 pt-8 flex flex-col items-center gap-4">
            <div className="relative">
                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center">
                    <UserIcon className="w-20 h-20 text-green-500" />
                </div>
                <button
                    aria-label="Change profile picture"
                    className="absolute bottom-0 right-0 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200 hover:bg-gray-100"
                >
                    <CameraIcon />
                </button>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">{user?.name || user?.email || t('userProfile.name')}</h2>
            <div className="w-full flex flex-col gap-3 mt-2">
                <button 
                    onClick={() => onNavigate('profile')}
                    className="w-full text-center py-3 px-6 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-colors">
                    {t('userProfile.myProfile')}
                </button>
                {/* Nếu là admin thì hiện thêm nút quản lý khóa học */}
                {user?.role?.trim() === 'admin' && (
                  <button
                    onClick={() => onNavigate('admin-courses')}
                    className="w-full text-center py-3 px-6 bg-lime-500 text-white font-semibold rounded-full hover:bg-lime-600 transition-colors">
                    Quản lý
                  </button>
                )}
                <button className="w-full text-center py-3 px-6 bg-white/70 text-gray-800 font-semibold rounded-full hover:bg-white transition-colors">
                    {t('userProfile.settings')}
                </button>
                <button
                    onClick={handleLogout}
                    className="w-full text-center py-3 px-6 bg-white/70 text-gray-800 font-semibold rounded-full hover:bg-white transition-colors"
                >
                    {t('userProfile.logout')}
                </button>
            </div>
        </div>
    );
}


export default UserProfile;
