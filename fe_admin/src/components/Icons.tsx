import React from 'react';

export const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

export const LoginArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

export const PlayIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-1" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);


export const ChevronLeftIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);

export const ChevronRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);

export const PhoneIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.083a15.86 15.86 0 013.667 3.667m-3.667-3.667C13.417 5.25 12.25 4.5 11 4.5c-1.82 0-3.375 1.25-4.5 2.583m4.5-2.583c-.917 1.083-2.25 2.5-4.5 2.583m0 0a14.25 14.25 0 00-3.667 3.667m3.667-3.667a5.952 5.952 0 01-1.5 2.083M3.75 9.75a14.25 14.25 0 003.667 3.667m0 0a5.952 5.952 0 012.083 1.5m-2.083-1.5a15.86 15.86 0 013.667 3.667m-3.667-3.667c1.083.917 2.5 2.25 2.583 4.5m-2.583-4.5C9.75 14.583 9 15.75 9 17.25c0 1.25.75 2.417 1.5 3.25" />
    </svg>
);

export const ArrowUpRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
);

const IconWrapper: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => (
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color}`}>
        {children}
    </div>
);

export const HandsOnIcon: React.FC = () => (
    <IconWrapper color="bg-green-100 text-green-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" /><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21.75a2.25 2.25 0 01-2.25-2.25v-8.25a2.25 2.25 0 012.25-2.25h8.25a2.25 2.25 0 012.25 2.25v8.25a2.25 2.25 0 01-2.25 2.25H8.25z" /></svg>
    </IconWrapper>
);

export const CertificationIcon: React.FC = () => (
    <IconWrapper color="bg-orange-100 text-orange-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" /></svg>
    </IconWrapper>
);

export const InsightsIcon: React.FC = () => (
    <IconWrapper color="bg-purple-100 text-purple-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l6-6" /></svg>
    </IconWrapper>
);

export const CustomizableIcon: React.FC = () => (
    <IconWrapper color="bg-blue-100 text-blue-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.007 1.11-1.227l1.108-.442c.66-.263 1.39.023 1.76.626l.473.713c.25.375.72.563 1.16.413l1.24-.413c.61-.204 1.27.143 1.57.737l.5 1c.3.593.02 1.33-.59 1.57l-1.24.413c-.44.15-1.01.62-1.16.987l-.473.713c-.37.593-.02 1.39.63 1.76l1.108.442c.55.22 1.02.685 1.11 1.227l.128.773c.09.54-.17 1.08-.63 1.45l-.85.635c-.45.337-1.03.52-1.62.433l-1.39-.208c-.6-.09-1.18.2-1.5.687l-.635.85c-.37.5-.91.78-1.45.63l-.773-.128c-.54-.09-1.007-.56-1.227-1.11l-.442-1.108c-.263-.66-.023-1.39.626-1.76l.713-.473c.375-.25.563-.72.413-1.16l-.413-1.24c-.204-.61.143-1.27.737-1.57l1-.5c.593-.3 1.33.02 1.57.59l.413 1.24c.15.44.62 1.01.987 1.16l.713.473c.593.37 1.39.02 1.76-.63l.442-1.108c.22-.55.685-1.02 1.227-1.11l.773-.128c.54-.09 1.08.17 1.45.63l.635.85c.337.45.52 1.03.433 1.62l-.208 1.39c-.09.6.2 1.18.687 1.5l.85.635c.5.37.78.91.63 1.45l-.128.773c-.09.54-.56 1.007-1.11 1.227l-1.108.442c-.66.263-1.39-.023-1.76-.626l-.473-.713c-.25-.375-.72-.563-1.16-.413l-1.24.413c-.61.204-1.27-.143-1.57-.737l-.5-1c-.3-.593-.02-1.33.59-1.57l1.24-.413c.44-.15.8-.68.65-1.12l-.24-1.203c-.15-.75-.9-1.2-1.65-1.05l-1.203.24c-.48.096-.88.496-.976.976l-.24 1.203c-.15.75.3 1.5 1.05 1.65l1.203.24c.75.15 1.2.9 1.05 1.65l-.24 1.203c-.096.48-.496.88-.976.976l-1.203.24c-.75.15-1.5-.3-1.65-1.05l-.24-1.203c-.15-.48.05-.98.48-1.28l.715-.535c.315-.236.425-.65.285-.995l-.285-.7c-.14-.345-.51-.525-.855-.385l-.7.285c-.345.14-.525.51-.385.855l.285.7c.14.345.03.76-.285.995l-.715.535c-.43.3-.63.8-.48 1.28l.24 1.203c.15.75.9 1.2 1.65 1.05l1.203-.24c.48-.096.88-.496.976-.976l.24-1.203c.15-.75-.3-1.5-1.05-1.65l-1.203-.24c-.75-.15-1.2-.9-1.05-1.65l.24-1.203c.096-.48.496-.88.976-.976l1.203-.24c.75-.15 1.5.3 1.65 1.05l.24 1.203z" /></svg>
    </IconWrapper>
);

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

export const CameraIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
export const PencilIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);