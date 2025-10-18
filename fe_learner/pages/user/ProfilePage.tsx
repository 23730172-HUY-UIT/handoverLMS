import React from 'react';
import Header from '../../modules/Header';
import { Footer } from '../../modules/Footer';
import { ProfileSettings } from '../../modules/ProfileSettings';

export default function ProfilePage() {
  return (
    <div className="bg-white text-gray-800 font-sans overflow-x-hidden min-h-screen flex flex-col">
      {/* <div className="relative">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-green-100 via-lime-50 to-white -z-10"></div>
        <Header onNavigate={onNavigate} />
      </div> */}
      <main className="flex-grow">
        <ProfileSettings />
      </main>
      <Footer />
    </div>
  );
}
