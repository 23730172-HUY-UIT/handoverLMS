import React, { useEffect, useState } from 'react';

import MarkdownEditor from '../components/MarkdownEditor';
import CreatePackageModal from '../modules/CreatePackageModal';
import { createPackage, fetchAllPackages, updatePackage, deletePackage } from '../adminApi/packageApi';
import { uploadLessonFile } from '../adminApi/uploadApi';
import { fetchAllCourses, fetchCourseDetail, updateCourse, createCourse, deleteCourse } from '../adminApi/courseApi';

// Type definitions
interface LessonContent {
  video_url?: string;
  slide_url?: string;
  pdf_url?: string;
  content?: string;
}
interface Lesson {
  id?: string;
  title: string;
  duration?: string;
  content?: LessonContent;
}
interface Module {
  id?: string;
  title: string;
  lessons: Lesson[];
}
interface Course {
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

const emptyLesson: Lesson = { title: '', duration: '', content: {} };
const emptyModule: Module = { title: '', lessons: [] };
const emptyCourse: Course = {
  title: '',
  subtitle: '',
  description: '',
  image: '',
  level: '',
  schedule: '',
  duration: '',
  effort: '',
  language: '',
  certificate: false,
  tags: [],
  skills: [],
  outcomes: [],
  modules: [],
};

const mockCourses = [
  { id: '1', title: 'Khóa học A' },
  { id: '2', title: 'Khóa học B' },
  { id: '3', title: 'Khóa học C' },
];

const tabs = [
  { key: 'courses', label: 'Khóa học' },
  { key: 'packages', label: 'Gói khóa học' },
];

interface CoursePackage {
  id: number;
  title: string;
  description: string;
  course_ids: number[];
}


export default function AdminCoursesPage() {
  // ===================== State: Course =====================
  const [courses, setCourses] = useState<Course[]>([]);
  const [selected, setSelected] = useState<Course | null>(null);
  const [form, setForm] = useState<Course>(emptyCourse);
  const [tagInput, setTagInput] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [outcomeInput, setOutcomeInput] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showContentModal, setShowContentModal] = useState(false);
  const [editingContent, setEditingContent] = useState<{modIdx: number, lessonIdx: number, value: string} | null>(null);

  // ===================== State: Package =====================
  const [packages, setPackages] = useState<CoursePackage[]>([]);
  const [editingPackage, setEditingPackage] = useState<CoursePackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // ===================== State: UI =====================
  const [activeTab, setActiveTab] = useState('courses');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // ===================== Effect: Fetch Data =====================
  useEffect(() => {
    setLoading(true);
    fetchAllCourses()
      .then(
        data => { 
          const mapData = data.map (item =>({
            ...item,
            id: item.course_id
          })
          )
          setCourses(mapData);
        }
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (activeTab === 'packages') {
      fetchAllPackages().then(setPackages).catch(() => setPackages([]));
    }
  }, [activeTab]);

  // ===================== Handlers: Course =====================
  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa khóa học này?')) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await deleteCourse(id);
      setSuccess('Đã xóa khóa học!');
      const list = await fetchAllCourses();
      setCourses(list);
      setSelected(null);
      setForm(emptyCourse);
    } catch (e: any) {
      setError('Lỗi khi xóa khóa học');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCourseDetail(id);
      setSelected(data);
      setForm({ ...data });
    } catch (e: any) {
      setError('Không thể tải thông tin khóa học');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(f => ({
      ...f,
      [name]: type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : type === 'number'
        ? Number(value)
        : value,
    }));
  };

  const handleModuleChange = (idx: number, field: string, value: string) => {
    setForm(f => {
      const modules = [...f.modules];
      modules[idx] = { ...modules[idx], [field]: value };
      return { ...f, modules };
    });
  };
  const handleAddModule = () => {
    setForm(f => ({ ...f, modules: [...f.modules, { ...emptyModule, id: undefined }] }));
  };
  const handleRemoveModule = (idx: number) => {
    setForm(f => ({ ...f, modules: f.modules.filter((_, i) => i !== idx) }));
  };

  const handleLessonChange = (modIdx: number, lessonIdx: number, field: string, value: string) => {
    setForm(f => {
      const modules = [...f.modules];
      const lessons = [...modules[modIdx].lessons];
      lessons[lessonIdx] = { ...lessons[lessonIdx], [field]: value };
      modules[modIdx] = { ...modules[modIdx], lessons };
      return { ...f, modules };
    });
  };
  const handleLessonContentChange = (modIdx: number, lessonIdx: number, field: string, value: string) => {
    setForm(f => {
      const modules = [...f.modules];
      const lessons = [...modules[modIdx].lessons];
      const content = { ...lessons[lessonIdx].content, [field]: value };
      lessons[lessonIdx] = { ...lessons[lessonIdx], content };
      modules[modIdx] = { ...modules[modIdx], lessons };
      return { ...f, modules };
    });
  };
  const handleAddLesson = (modIdx: number) => {
    setForm(f => {
      const modules = [...f.modules];
      modules[modIdx] = { ...modules[modIdx], lessons: [...modules[modIdx].lessons, { ...emptyLesson, id: undefined }] };
      return { ...f, modules };
    });
  };
  const handleRemoveLesson = (modIdx: number, lessonIdx: number) => {
    setForm(f => {
      const modules = [...f.modules];
      modules[modIdx] = { ...modules[modIdx], lessons: modules[modIdx].lessons.filter((_, i) => i !== lessonIdx) };
      return { ...f, modules };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    const cleanForm = {
      ...form,
      modules: form.modules.map(mod => {
        const isOldModule = mod.id && /^\d+$/.test(mod.id.toString());
        return {
          ...mod,
          id: isOldModule ? mod.id : undefined,
          lessons: mod.lessons.map(lesson => {
            const isOldLesson = lesson.id && /^\d+$/.test(lesson.id.toString());
            return {
              ...lesson,
              id: isOldLesson ? lesson.id : undefined,
            };
          })
        };
      })
    };
    try {
      if (selected && selected.id) {
        await updateCourse(selected.id, cleanForm);
        setSuccess('Cập nhật thành công!');
      } else {
        await createCourse(cleanForm);
        setSuccess('Tạo mới thành công!');
      }
      const list = await fetchAllCourses();
      setCourses(list);
      setSelected(null);
      setForm(emptyCourse);
    } catch (e: any) {
      setError('Lỗi khi lưu khóa học');
    } finally {
      setLoading(false);
    }
  };

  // ===================== Handlers: Package =====================
  const handleCreateOrUpdatePackage = async (data: { title: string; description: string; courses: string[] }) => {
    try {
      setLoading(true);
      setError('');
      const course_ids = data.courses.map(id => Number(id));
      if (editingPackage) {
        await updatePackage(editingPackage.id, { title: data.title, description: data.description, course_ids });
        setSuccess('Cập nhật gói khóa học thành công!');
      } else {
        await createPackage({ title: data.title, description: data.description, course_ids });
        setSuccess('Tạo gói khóa học thành công!');
      }
      const pkgs = await fetchAllPackages();
      setPackages(pkgs);
      setModalOpen(false);
      setEditingPackage(null);
    } catch (e: any) {
      setError('Lỗi khi lưu gói khóa học');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePackage = async (id: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa gói này?')) return;
    try {
      setLoading(true);
      await deletePackage(id);
      setSuccess('Đã xóa gói khóa học!');
      const pkgs = await fetchAllPackages();
      setPackages(pkgs);
    } catch (e: any) {
      setError('Lỗi khi xóa gói khóa học');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* <h1 className="text-3xl font-bold mb-6 text-green-700">Quản lý khóa học</h1>
      {loading && <div>Đang tải...</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">{success}</div>}
      <div className="mb-8">
        <button
          className="bg-gradient-to-r from-green-400 to-lime-500 text-white px-6 py-2 rounded shadow hover:scale-105 transition mb-4"
          onClick={() => { setSelected(null); setForm(emptyCourse); setShowModal(true); }}
        >
          Thêm mới khóa học
        </button>
        <ul className="divide-y bg-white rounded shadow">
          {courses.map(c => (
            <li key={c.id} className="py-3 px-4 flex items-center justify-between hover:bg-lime-50">
              <span className="font-semibold text-green-700">{c.title}</span>
              <div className="flex gap-2">
                <button className="text-blue-600 underline font-medium" onClick={() => { handleEdit(c.id!); setShowModal(true); }}>Sửa</button>
                <button className="text-red-500 underline font-medium" onClick={() => handleDelete(c.id!)}>Xóa</button>
              </div>
            </li>
          ))}
        </ul>
      </div> */}

      {/* Nav tabs */}
      <div className="flex gap-8 border-b mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-2 text-lg font-semibold border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-500 hover:text-green-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "courses" && (
        <div className="bg-white rounded shadow p-8 text-gray-700">
          {/* Nội dung quản lý khóa học */}
          <div className="flex justify-between mb-6">
            <div className="text-3xl font-bold mb-6 text-green-700">
              Danh sách khóa học
            </div>

            <button
              className="px-5 py-2 bg-gradient-to-r from-green-400 to-lime-500 text-white rounded-lg shadow font-semibold hover:scale-105 transition"
              onClick={() => {
                setSelected(null);
                setForm(emptyCourse);
                setShowModal(true);
              }}
            >
              Thêm mới khóa học
            </button>
          </div>
          <ul className="">
            {courses.map((course) => (
              <li
                key={course.id}
                className="p-4 bg-white-50  border-t-2 border-t-emerald-600 flex items-center justify-between hover:bg-lime-50"
              >
                <span className="font-medium text-green-700">
                  {course.title}
                </span>
                <div className="flex gap-2">
                  <button
                    className="text-blue-600 underline font-medium"
                    onClick={() => {
                      handleEdit(course.id!);
                      setShowModal(true);
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    className="text-red-500 underline font-medium"
                    onClick={() => handleDelete(course.id!)}
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {activeTab === "packages" && (
        <div>
          <div className="flex justify-end mb-6">
            <button
              onClick={() => { 
                setEditingPackage(null);
                setModalOpen(true);
              }}
              className="px-5 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 font-semibold"
            >
              Tạo gói khóa học
            </button>
          </div>
          {/* Danh sách gói khóa học */}
          <div className="bg-white rounded shadow p-8 text-gray-700">
            <h2 className="text-xl font-bold mb-4 text-green-700">Danh sách gói khóa học</h2>
            {packages.length === 0 ? (
              <div className="text-gray-500">Chưa có gói khóa học nào.</div>
            ) : (
              <ul className="divide-y">
                {packages.map(pkg => (
                  <li key={pkg.id} className="py-3 px-2 flex flex-col gap-1">
                    <span className="font-semibold text-green-700">{pkg.title}</span>
                    <span className="text-gray-600">{pkg.description}</span>
                    <span className="text-xs text-gray-400">Khóa học:</span>
                    <ul className="ml-4 list-disc text-sm text-gray-700">
                      {pkg.course_ids.map(cid => {
                        const course = courses.find(c => String(c.id) === String(cid));
                        return course ? (
                          <li key={cid}>{course.title}</li>
                        ) : (
                          <li key={cid} className="text-red-400">Không tìm thấy khóa học (ID: {cid})</li>
                        );
                      })}
                    </ul>
                    <div className="flex gap-2 mt-2">
                      <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm" onClick={() => {
                        if (!modalOpen) {
                          setEditingPackage(pkg);
                          setModalOpen(true);
                          console.log(1)
                          console.log(pkg.title)
                        }
                      }}>Sửa</button>
                      <button className="px-3 py-1 bg-red-500 text-white rounded text-sm" onClick={() => handleDeletePackage(pkg.id)}>Xóa</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <CreatePackageModal
            open={modalOpen}
            onClose={() => {
              setModalOpen(false);
              setTimeout(() => setEditingPackage(null), 300); // Đợi modal đóng hoàn toàn mới reset editingPackage
            }}
            onCreate={handleCreateOrUpdatePackage}
            availableCourses={courses.map(c => ({ id: c.id!, title: c.title }))}
            packageData={editingPackage ? {
              title: editingPackage.title,
              description: editingPackage.description,
              courses: editingPackage.course_ids.map(String)
            } : undefined}
          />
        </div>
      )}

      {/* Modal form thêm/sửa khóa học */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-5xl relative animate-fadeIn overflow-y-auto max-h-[95vh]">
            <button
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <form
              onSubmit={async (e) => {
                await handleSubmit(e);
                setShowModal(false);
              }}
              className="space-y-6"
            >
              {/* ...form fields... */}
              {/* Copy toàn bộ phần form cũ vào đây, giữ nguyên logic */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ...existing code... */}
                <div>
                  <label className="block font-semibold">Tên khóa học</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold">Subtitle</label>
                  <input
                    name="subtitle"
                    value={form.subtitle}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block font-semibold">Mô tả</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold">Ảnh</label>
                  <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold">Level</label>
                  <input
                    name="level"
                    value={form.level}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold">Duration</label>
                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold">Effort</label>
                  <input
                    name="effort"
                    value={form.effort}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold">Language</label>
                  <input
                    name="language"
                    value={form.language}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="font-semibold">Certificate</label>
                  <input
                    type="checkbox"
                    name="certificate"
                    checked={!!form.certificate}
                    onChange={handleChange}
                  />
                </div>
                {/* Tag input UI */}
                <div>
                  <label className="block font-semibold mb-1">Tags</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {form.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                        <button
                          type="button"
                          className="ml-2 text-red-500 hover:text-red-700"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              tags: f.tags?.filter((_, i) => i !== idx),
                            }))
                          }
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
                      placeholder="Thêm tag..."
                      value={tagInput || ""}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (
                          (e.key === "Enter" || e.key === ",") &&
                          tagInput.trim()
                        ) {
                          e.preventDefault();
                          if (!form.tags?.includes(tagInput.trim()))
                            setForm((f) => ({
                              ...f,
                              tags: [...(f.tags || []), tagInput.trim()],
                            }));
                          setTagInput("");
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="bg-green-500 text-white px-4 py-2 rounded"
                      onClick={() => {
                        if (
                          tagInput.trim() &&
                          !form.tags?.includes(tagInput.trim())
                        )
                          setForm((f) => ({
                            ...f,
                            tags: [...(f.tags || []), tagInput.trim()],
                          }));
                        setTagInput("");
                      }}
                    >
                      Thêm
                    </button>
                  </div>
                </div>
                {/* Skill input UI */}
                <div>
                  <label className="block font-semibold mb-1">Skills</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {form.skills?.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                        <button
                          type="button"
                          className="ml-2 text-red-500 hover:text-red-700"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              skills: f.skills?.filter((_, i) => i !== idx),
                            }))
                          }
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
                      placeholder="Thêm skill..."
                      value={skillInput || ""}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (
                          (e.key === "Enter" || e.key === ",") &&
                          skillInput.trim()
                        ) {
                          e.preventDefault();
                          if (!form.skills?.includes(skillInput.trim()))
                            setForm((f) => ({
                              ...f,
                              skills: [...(f.skills || []), skillInput.trim()],
                            }));
                          setSkillInput("");
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="bg-blue-500 text-white px-4 py-2 rounded"
                      onClick={() => {
                        if (
                          skillInput.trim() &&
                          !form.skills?.includes(skillInput.trim())
                        )
                          setForm((f) => ({
                            ...f,
                            skills: [...(f.skills || []), skillInput.trim()],
                          }));
                        setSkillInput("");
                      }}
                    >
                      Thêm
                    </button>
                  </div>
                </div>
                {/* Outcome input UI */}
                <div>
                  <label className="block font-semibold mb-1">Outcomes</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {form.outcomes?.map((outcome, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center bg-lime-100 text-lime-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {outcome}
                        <button
                          type="button"
                          className="ml-2 text-red-500 hover:text-red-700"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              outcomes: f.outcomes?.filter((_, i) => i !== idx),
                            }))
                          }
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
                      placeholder="Thêm outcome..."
                      value={outcomeInput || ""}
                      onChange={(e) => setOutcomeInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (
                          (e.key === "Enter" || e.key === ",") &&
                          outcomeInput.trim()
                        ) {
                          e.preventDefault();
                          if (!form.outcomes?.includes(outcomeInput.trim()))
                            setForm((f) => ({
                              ...f,
                              outcomes: [
                                ...(f.outcomes || []),
                                outcomeInput.trim(),
                              ],
                            }));
                          setOutcomeInput("");
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="bg-lime-500 text-white px-4 py-2 rounded"
                      onClick={() => {
                        if (
                          outcomeInput.trim() &&
                          !form.outcomes?.includes(outcomeInput.trim())
                        )
                          setForm((f) => ({
                            ...f,
                            outcomes: [
                              ...(f.outcomes || []),
                              outcomeInput.trim(),
                            ],
                          }));
                        setOutcomeInput("");
                      }}
                    >
                      Thêm
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded p-4 mt-2">
                  <label className="block font-semibold mb-1">
                    Instructor (tự động lấy từ user, không chỉnh sửa)
                  </label>
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        selected?.instructor?.avatar ||
                        "https://ui-avatars.com/api/?name=Admin"
                      }
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-bold text-green-700">
                        {selected?.instructor?.name || "Admin"}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {selected?.instructor?.title || "Instructor"}
                      </div>
                      <div className="text-gray-700 text-xs">
                        {selected?.instructor?.bio || "..."}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Modules & Lessons */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-green-700">
                    Modules & Lessons
                  </h2>
                  <button
                    type="button"
                    className="bg-lime-500 text-white px-4 py-1 rounded shadow hover:scale-105 transition"
                    onClick={handleAddModule}
                  >
                    + Thêm module
                  </button>
                </div>
                <div className="space-y-4">
                  {form.modules.map((mod, modIdx) => (
                    <div
                      key={mod.id || modIdx}
                      className="border rounded-lg bg-lime-50 p-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          className="font-bold text-green-700 flex-1 border-b border-green-400 bg-transparent focus:outline-none px-2 py-1"
                          placeholder="Tên module"
                          value={mod.title}
                          onChange={(e) =>
                            handleModuleChange(modIdx, "title", e.target.value)
                          }
                        />
                        <button
                          type="button"
                          className="text-red-500 font-bold px-2"
                          onClick={() => handleRemoveModule(modIdx)}
                        >
                          X
                        </button>
                      </div>
                      {/* Lessons */}
                      <div className="space-y-2">
                        {mod.lessons.map((lesson, lessonIdx) => (
                          <div
                            key={lesson.id || lessonIdx}
                            className="bg-white rounded shadow p-4 mb-2"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <input
                                className="font-semibold flex-1 border-b border-lime-400 bg-transparent focus:outline-none px-2 py-1"
                                placeholder="Tên bài học"
                                value={lesson.title}
                                onChange={(e) =>
                                  handleLessonChange(
                                    modIdx,
                                    lessonIdx,
                                    "title",
                                    e.target.value
                                  )
                                }
                              />
                              <input
                                className="w-32 border-b border-lime-400 bg-transparent focus:outline-none px-2 py-1"
                                placeholder="Thời lượng"
                                value={lesson.duration || ""}
                                onChange={(e) =>
                                  handleLessonChange(
                                    modIdx,
                                    lessonIdx,
                                    "duration",
                                    e.target.value
                                  )
                                }
                              />
                              <button
                                type="button"
                                className="text-red-400 font-bold px-2"
                                onClick={() =>
                                  handleRemoveLesson(modIdx, lessonIdx)
                                }
                              >
                                X
                              </button>
                            </div>
                            {/* Lesson Content */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {/* Video URL + upload */}
                              <div>
                                <input
                                  className="border rounded p-2 w-full mb-1"
                                  placeholder="Video URL"
                                  value={lesson.content?.video_url || ""}
                                  onChange={(e) =>
                                    handleLessonContentChange(
                                      modIdx,
                                      lessonIdx,
                                      "video_url",
                                      e.target.value
                                    )
                                  }
                                />
                                <input
                                  type="file"
                                  accept="video/*"
                                  className="block mt-1"
                                  onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      const url = await uploadLessonFile(
                                        e.target.files[0]
                                      );
                                      handleLessonContentChange(
                                        modIdx,
                                        lessonIdx,
                                        "video_url",
                                        url
                                      );
                                    }
                                  }}
                                />
                              </div>
                              {/* Slide URL + upload */}
                              <div>
                                <input
                                  className="border rounded p-2 w-full mb-1"
                                  placeholder="Slide URL"
                                  value={lesson.content?.slide_url || ""}
                                  onChange={(e) =>
                                    handleLessonContentChange(
                                      modIdx,
                                      lessonIdx,
                                      "slide_url",
                                      e.target.value
                                    )
                                  }
                                />
                                <input
                                  type="file"
                                  accept=".ppt,.pptx,.odp,.key,.pdf"
                                  className="block mt-1"
                                  onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      const url = await uploadLessonFile(
                                        e.target.files[0]
                                      );
                                      handleLessonContentChange(
                                        modIdx,
                                        lessonIdx,
                                        "slide_url",
                                        url
                                      );
                                    }
                                  }}
                                />
                              </div>
                              {/* PDF URL + upload */}
                              <div>
                                <input
                                  className="border rounded p-2 w-full mb-1"
                                  placeholder="PDF URL"
                                  value={lesson.content?.pdf_url || ""}
                                  onChange={(e) =>
                                    handleLessonContentChange(
                                      modIdx,
                                      lessonIdx,
                                      "pdf_url",
                                      e.target.value
                                    )
                                  }
                                />
                                <input
                                  type="file"
                                  accept=".pdf"
                                  className="block mt-1"
                                  onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      const url = await uploadLessonFile(
                                        e.target.files[0]
                                      );
                                      handleLessonContentChange(
                                        modIdx,
                                        lessonIdx,
                                        "pdf_url",
                                        url
                                      );
                                    }
                                  }}
                                />
                              </div>
                              {/* Text content */}
                              <textarea
                                className="border rounded p-2 cursor-pointer"
                                placeholder="Nội dung bài học (text)"
                                value={lesson.content?.content || ""}
                                readOnly
                                onClick={() => {
                                  setEditingContent({
                                    modIdx,
                                    lessonIdx,
                                    value: lesson.content?.content || "",
                                  });
                                  setShowContentModal(true);
                                }}
                                style={{ background: "#f8fafc" }}
                              />
                            </div>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="bg-green-400 text-white px-3 py-1 rounded shadow hover:scale-105 transition"
                          onClick={() => handleAddLesson(modIdx)}
                        >
                          + Thêm bài học
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition text-lg"
              >
                {selected ? "Cập nhật" : "Tạo mới"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal nhập nội dung bài học với markdown editor */}
      {showContentModal && editingContent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-4xl relative animate-fadeIn overflow-y-auto max-h-[98vh]">
            <button
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={() => setShowContentModal(false)}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-4">
              Soạn nội dung bài học (Markdown)
            </h2>
            <MarkdownEditor
              value={
                typeof editingContent.value === "string"
                  ? editingContent.value
                  : ""
              }
              onChange={(val) => {
                setEditingContent((ec) =>
                  ec ? { ...ec, value: val || "" } : ec
                );
              }}
            />
            <div className="mt-4 text-right flex gap-2 justify-end">
              <button
                className="bg-gray-200 px-4 py-2 rounded"
                onClick={() => setShowContentModal(false)}
              >
                Hủy
              </button>
              <button
                className="bg-green-500 text-white px-4 py-2 rounded"
                onClick={() => {
                  if (editingContent) {
                    handleLessonContentChange(
                      editingContent.modIdx,
                      editingContent.lessonIdx,
                      "content",
                      editingContent.value || ""
                    );
                  }
                  setShowContentModal(false);
                }}
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal tạo gói khóa học */}
      {/* <CreatePackageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
  onCreate={handleCreateOrUpdatePackage}
        availableCourses={courses.map(c => ({ id: c.id!, title: c.title }))}
      /> */}
    </div>
  );
}