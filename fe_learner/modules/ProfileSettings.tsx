import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { UserIcon, CameraIcon, PencilIcon } from '../components/Icons';

export const ProfileSettings = () => {
    const { t } = useTranslation();
    const [userName, setUserName] = useState('User Name');
    const [tempUserName, setTempUserName] = useState('User Name');
    const [isEditingName, setIsEditingName] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileSelect = () => fileInputRef.current?.click();

    const handleNameEditToggle = () => {
        if (isEditingName) {
            setUserName(tempUserName);
        } else {
            setTempUserName(userName);
        }
        setIsEditingName(!isEditingName);
    };

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
                    Profile Settings
                </h2>
                <div className="max-w-4xl mx-auto bg-gray-50/50 rounded-3xl p-8 shadow-sm">
                    {/* Avatar Section */}
                    <div className="flex flex-col items-center gap-4 mb-10">
                        <div className="relative">
                            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-md">
                                {avatarPreview ? (
                                    <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon className="w-24 h-24 text-gray-400" />
                                )}
                            </div>
                            <button
                                onClick={triggerFileSelect}
                                aria-label="Change profile picture"
                                className="absolute bottom-1 right-1 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center shadow-md border-2 border-white hover:bg-green-600 transition-colors"
                            >
                                <CameraIcon />
                            </button>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleAvatarChange}
                                className="hidden"
                                aria-hidden="true"
                            />
                        </div>
                    </div>

                    {/* User Info Section */}
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">User Information</h3>
                            <div className="flex items-center gap-4">
                                <label htmlFor="username" className="font-semibold text-gray-600 w-32">User Name</label>
                                <div className="flex-grow flex items-center gap-2">
                                    <input
                                        id="username"
                                        type="text"
                                        value={isEditingName ? tempUserName : userName}
                                        onChange={(e) => setTempUserName(e.target.value)}
                                        readOnly={!isEditingName}
                                        className={`flex-grow p-3 rounded-lg border ${isEditingName ? 'border-green-400 bg-white' : 'border-gray-200 bg-gray-100 cursor-default'} focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors`}
                                    />
                                    <button onClick={handleNameEditToggle} className="p-3 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors">
                                        {isEditingName ? 'Save' : <PencilIcon />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Change Password Section */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Change Password</h3>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="current-password" className="font-semibold text-gray-600 block mb-2">Current Password</label>
                                    <input id="current-password" type="password" placeholder="••••••••" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400" />
                                </div>
                                <div>
                                    <label htmlFor="new-password" className="font-semibold text-gray-600 block mb-2">New Password</label>
                                    <input id="new-password" type="password" placeholder="••••••••" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400" />
                                </div>
                                <div>
                                    <label htmlFor="confirm-password" className="font-semibold text-gray-600 block mb-2">Confirm New Password</label>
                                    <input id="confirm-password" type="password" placeholder="••••••••" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400" />
                                </div>
                                <div className="flex justify-end pt-2">
                                    <button className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition-colors shadow-sm hover:shadow-md">
                                        Update Password
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
