
import React from 'react';
import { Course } from '../types';

interface CourseFormModalProps {
    show: boolean;
    form: Course;
    selected: Course | null;
    tagInput: string;
    skillInput: string;
    outcomeInput: string;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => Promise<void>;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onTagInputChange: (value: string) => void;
    onSkillInputChange: (value: string) => void;
    onOutcomeInputChange: (value: string) => void;
    onAddTag: () => void;
    onRemoveTag: (idx: number) => void;
    onAddSkill: () => void;
    onRemoveSkill: (idx: number) => void;
    onAddOutcome: () => void;
    onRemoveOutcome: (idx: number) => void;
    onModuleChange: (idx: number, field: string, value: string) => void;
    onAddModule: () => void;
    onRemoveModule: (idx: number) => void;
    onLessonChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onLessonContentChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onAddLesson: (modIdx: number) => void;
    onRemoveLesson: (modIdx: number, lessonIdx: number) => void;
    onOpenContentEditor: (modIdx: number, lessonIdx: number, value: string) => void;
    onFileUpload: (file: File) => Promise<string>;
}

export function CourseFormModal({
                                    show,
                                    form,
                                    selected,
                                    tagInput,
                                    skillInput,
                                    outcomeInput,
                                    onClose,
                                    onSubmit,
                                    onChange,
                                    onTagInputChange,
                                    onSkillInputChange,
                                    onOutcomeInputChange,
                                    onAddTag,
                                    onRemoveTag,
                                    onAddSkill,
                                    onRemoveSkill,
                                    onAddOutcome,
                                    onRemoveOutcome,
                                    onModuleChange,
                                    onAddModule,
                                    onRemoveModule,
                                    onLessonChange,
                                    onLessonContentChange,
                                    onAddLesson,
                                    onRemoveLesson,
                                    onOpenContentEditor,
                                    onFileUpload,
                                }: CourseFormModalProps) {
    if (!show) return null;

    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
            e.preventDefault();
            onAddTag();
        }
    };

    const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === 'Enter' || e.key === ',') && skillInput.trim()) {
            e.preventDefault();
            onAddSkill();
        }
    };

    const handleOutcomeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === 'Enter' || e.key === ',') && outcomeInput.trim()) {
            e.preventDefault();
            onAddOutcome();
        }
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        await onSubmit(e);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-5xl relative animate-fadeIn overflow-y-auto max-h-[95vh]">
                <button
                    className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
                    onClick={onClose}
                >
                    &times;
                </button>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block font-semibold">Tên khóa học</label>
                            <input
                                name="title"
                                value={form.title}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                                required
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Subtitle</label>
                            <input
                                name="subtitle"
                                value={form.subtitle}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block font-semibold">Mô tả</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                                required
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Ảnh</label>
                            <input
                                name="image"
                                value={form.image}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                                required
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Level</label>
                            <input
                                name="level"
                                value={form.level}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Duration</label>
                            <input
                                name="duration"
                                value={form.duration}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Effort</label>
                            <input
                                name="effort"
                                value={form.effort}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                            />
                        </div>
                        <div>
                            <label className="block font-semibold">Language</label>
                            <input
                                name="language"
                                value={form.language}
                                onChange={onChange}
                                className="w-full border rounded p-2"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="font-semibold">Certificate</label>
                            <input
                                type="checkbox"
                                name="certificate"
                                checked={!!form.certificate}
                                onChange={onChange}
                            />
                        </div>

                        <TagInput
                            label="Tags"
                            tags={form.tags || []}
                            input={tagInput}
                            onInputChange={onTagInputChange}
                            onKeyDown={handleTagKeyDown}
                            onAdd={onAddTag}
                            onRemove={onRemoveTag}
                            colorClass="bg-green-100 text-green-700"
                            buttonClass="bg-green-500"
                        />

                        <TagInput
                            label="Skills"
                            tags={form.skills || []}
                            input={skillInput}
                            onInputChange={onSkillInputChange}
                            onKeyDown={handleSkillKeyDown}
                            onAdd={onAddSkill}
                            onRemove={onRemoveSkill}
                            colorClass="bg-blue-100 text-blue-700"
                            buttonClass="bg-blue-500"
                        />

                        <TagInput
                            label="Outcomes"
                            tags={form.outcomes || []}
                            input={outcomeInput}
                            onInputChange={onOutcomeInputChange}
                            onKeyDown={handleOutcomeKeyDown}
                            onAdd={onAddOutcome}
                            onRemove={onRemoveOutcome}
                            colorClass="bg-lime-100 text-lime-700"
                            buttonClass="bg-lime-500"
                        />

                        <InstructorInfo instructor={selected?.instructor} />
                    </div>

                    <ModulesSection
                        modules={form.modules}
                        onModuleChange={onModuleChange}
                        onAddModule={onAddModule}
                        onRemoveModule={onRemoveModule}
                        onLessonChange={onLessonChange}
                        onLessonContentChange={onLessonContentChange}
                        onAddLesson={onAddLesson}
                        onRemoveLesson={onRemoveLesson}
                        onOpenContentEditor={onOpenContentEditor}
                        onFileUpload={onFileUpload}
                    />

                    <button
                        type="submit"
                        className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition text-lg"
                    >
                        {selected ? 'Cập nhật' : 'Tạo mới'}
                    </button>
                </form>
            </div>
        </div>
    );
}

// ===================== Sub-components =====================

interface TagInputProps {
    label: string;
    tags: string[];
    input: string;
    onInputChange: (value: string) => void;
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    onAdd: () => void;
    onRemove: (idx: number) => void;
    colorClass: string;
    buttonClass: string;
}

function TagInput({ label, tags, input, onInputChange, onKeyDown, onAdd, onRemove, colorClass, buttonClass }: TagInputProps) {
    return (
        <div>
            <label className="block font-semibold mb-1">{label}</label>
            <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, idx) => (
                    <span key={idx} className={`inline-flex items-center ${colorClass} px-3 py-1 rounded-full text-sm font-medium`}>
            {tag}
                        <button
                            type="button"
                            className="ml-2 text-red-500 hover:text-red-700"
                            onClick={() => onRemove(idx)}
                        >
              &times;
            </button>
          </span>
                ))}
            </div>
            <div className="flex gap-2">
                <input
                    type="text"
                    className="border rounded p-2 flex-1"
                    placeholder={`Thêm ${label.toLowerCase()}...`}
                    value={input}
                    onChange={(e) => onInputChange(e.target.value)}
                    onKeyDown={onKeyDown}
                />
                <button
                    type="button"
                    className={`${buttonClass} text-white px-4 py-2 rounded`}
                    onClick={onAdd}
                >
                    Thêm
                </button>
            </div>
        </div>
    );
}

interface InstructorInfoProps {
    instructor?: {
        avatar?: string;
        name?: string;
        title?: string;
        bio?: string;
    };
}

function InstructorInfo({ instructor }: InstructorInfoProps) {
    return (
        <div className="bg-gray-50 rounded p-4 mt-2">
            <label className="block font-semibold mb-1">
                Instructor (tự động lấy từ user, không chỉnh sửa)
            </label>
            <div className="flex items-center gap-3">
                <img
                    src={instructor?.avatar || 'https://ui-avatars.com/api/?name=Admin'}
                    alt="avatar"
                    className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                    <div className="font-bold text-green-700">{instructor?.name || 'Admin'}</div>
                    <div className="text-gray-600 text-sm">{instructor?.title || 'Instructor'}</div>
                    <div className="text-gray-700 text-xs">{instructor?.bio || '...'}</div>
                </div>
            </div>
        </div>
    );
}

interface ModulesSectionProps {
    modules: any[];
    onModuleChange: (idx: number, field: string, value: string) => void;
    onAddModule: () => void;
    onRemoveModule: (idx: number) => void;
    onLessonChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onLessonContentChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onAddLesson: (modIdx: number) => void;
    onRemoveLesson: (modIdx: number, lessonIdx: number) => void;
    onOpenContentEditor: (modIdx: number, lessonIdx: number, value: string) => void;
    onFileUpload: (file: File) => Promise<string>;
}

function ModulesSection({
                            modules,
                            onModuleChange,
                            onAddModule,
                            onRemoveModule,
                            onLessonChange,
                            onLessonContentChange,
                            onAddLesson,
                            onRemoveLesson,
                            onOpenContentEditor,
                            onFileUpload,
                        }: ModulesSectionProps) {
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-green-700">Modules & Lessons</h2>
                <button
                    type="button"
                    className="bg-lime-500 text-white px-4 py-1 rounded shadow hover:scale-105 transition"
                    onClick={onAddModule}
                >
                    + Thêm module
                </button>
            </div>
            <div className="space-y-4">
                {modules.map((mod, modIdx) => (
                    <div key={mod.id || modIdx} className="border rounded-lg bg-lime-50 p-4">
                        <div className="flex items-center gap-2 mb-2">
                            <input
                                className="font-bold text-green-700 flex-1 border-b border-green-400 bg-transparent focus:outline-none px-2 py-1"
                                placeholder="Tên module"
                                value={mod.title}
                                onChange={(e) => onModuleChange(modIdx, 'title', e.target.value)}
                            />
                            <button
                                type="button"
                                className="text-red-500 font-bold px-2"
                                onClick={() => onRemoveModule(modIdx)}
                            >
                                X
                            </button>
                        </div>
                        <div className="space-y-2">
                            {mod.lessons.map((lesson: any, lessonIdx: number) => (
                                <LessonItem
                                    key={lesson.id || lessonIdx}
                                    lesson={lesson}
                                    modIdx={modIdx}
                                    lessonIdx={lessonIdx}
                                    onLessonChange={onLessonChange}
                                    onLessonContentChange={onLessonContentChange}
                                    onRemoveLesson={onRemoveLesson}
                                    onOpenContentEditor={onOpenContentEditor}
                                    onFileUpload={onFileUpload}
                                />
                            ))}
                            <button
                                type="button"
                                className="bg-green-400 text-white px-3 py-1 rounded shadow hover:scale-105 transition"
                                onClick={() => onAddLesson(modIdx)}
                            >
                                + Thêm bài học
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

interface LessonItemProps {
    lesson: any;
    modIdx: number;
    lessonIdx: number;
    onLessonChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onLessonContentChange: (modIdx: number, lessonIdx: number, field: string, value: string) => void;
    onRemoveLesson: (modIdx: number, lessonIdx: number) => void;
    onOpenContentEditor: (modIdx: number, lessonIdx: number, value: string) => void;
    onFileUpload: (file: File) => Promise<string>;
}

function LessonItem({
                        lesson,
                        modIdx,
                        lessonIdx,
                        onLessonChange,
                        onLessonContentChange,
                        onRemoveLesson,
                        onOpenContentEditor,
                        onFileUpload,
                    }: LessonItemProps) {
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
        if (e.target.files && e.target.files[0]) {
            const url = await onFileUpload(e.target.files[0]);
            onLessonContentChange(modIdx, lessonIdx, field, url);
        }
    };

    return (
        <div className="bg-white rounded shadow p-4 mb-2">
            <div className="flex items-center gap-2 mb-2">
                <input
                    className="font-semibold flex-1 border-b border-lime-400 bg-transparent focus:outline-none px-2 py-1"
                    placeholder="Tên bài học"
                    value={lesson.title}
                    onChange={(e) => onLessonChange(modIdx, lessonIdx, 'title', e.target.value)}
                />
                <input
                    className="w-32 border-b border-lime-400 bg-transparent focus:outline-none px-2 py-1"
                    placeholder="Thời lượng"
                    value={lesson.duration || ''}
                    onChange={(e) => onLessonChange(modIdx, lessonIdx, 'duration', e.target.value)}
                />
                <button
                    type="button"
                    className="text-red-400 font-bold px-2"
                    onClick={() => onRemoveLesson(modIdx, lessonIdx)}
                >
                    X
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <FileUploadField
                    label="Video URL"
                    value={lesson.content?.video_url || ''}
                    accept="video/*"
                    onChange={(e) => onLessonContentChange(modIdx, lessonIdx, 'video_url', e.target.value)}
                    onFileUpload={(e) => handleFileUpload(e, 'video_url')}
                />
                <FileUploadField
                    label="Slide URL"
                    value={lesson.content?.slide_url || ''}
                    accept=".ppt,.pptx,.odp,.key,.pdf"
                    onChange={(e) => onLessonContentChange(modIdx, lessonIdx, 'slide_url', e.target.value)}
                    onFileUpload={(e) => handleFileUpload(e, 'slide_url')}
                />
                <FileUploadField
                    label="PDF URL"
                    value={lesson.content?.pdf_url || ''}
                    accept=".pdf"
                    onChange={(e) => onLessonContentChange(modIdx, lessonIdx, 'pdf_url', e.target.value)}
                    onFileUpload={(e) => handleFileUpload(e, 'pdf_url')}
                />
                <textarea
                    className="border rounded p-2 cursor-pointer"
                    placeholder="Nội dung bài học (text)"
                    value={lesson.content?.content || ''}
                    readOnly
                    onClick={() => onOpenContentEditor(modIdx, lessonIdx, lesson.content?.content || '')}
                    style={{ background: '#f8fafc' }}
                />
            </div>
        </div>
    );
}

interface FileUploadFieldProps {
    label: string;
    value: string;
    accept: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FileUploadField({ label, value, accept, onChange, onFileUpload }: FileUploadFieldProps) {
    return (
        <div>
            <input
                className="border rounded p-2 w-full mb-1"
                placeholder={label}
                value={value}
                onChange={onChange}
            />
            <input
                type="file"
                accept={accept}
                className="block mt-1"
                onChange={onFileUpload}
            />
        </div>
    );
}