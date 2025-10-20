// Type definitions
export interface LessonContent {
    video_url?: string;
    slide_url?: string;
    pdf_url?: string;
    content?: string;
}
export interface Lesson {
    id?: string;
    title: string;
    duration?: string;
    content?: LessonContent;
}
export interface Module {
    id?: string;
    title: string;
    lessons: Lesson[];
}
export interface Course {
    id?: string;
    title: string;
    subtitle?: string;
    description: string;
    image: string;
    level?: string;
    schedule?: string;
    duration?: string;
    effort?: string;
    language?: string;
    certificate?: boolean;
    tags?: string[];
    skills?: string[];
    outcomes?: string[];
    modules: Module[];
    instructor?: {
        id: number;
        name: string;
        title: string;
        bio: string;
        avatar: string;
    };
}


export interface CoursePackage {
    id: number;
    title: string;
    description: string;
    course_ids: number[];
}
