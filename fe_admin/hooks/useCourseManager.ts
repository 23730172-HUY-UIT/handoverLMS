import { useState, useEffect } from "react";
import {
  fetchAllCourses,
  fetchCourseDetail,
  updateCourse,
  createCourse,
  deleteCourse,
} from "../adminApi/courseApi";
import {
  fetchAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "../adminApi/packageApi";
import { uploadLessonFile } from "../adminApi/uploadApi";
import { Lesson, Module, Course, CoursePackage } from "@/type.ts";

const emptyLesson: Lesson = { title: "", duration: "", content: {} };
const emptyModule: Module = { title: "", lessons: [] };
const emptyCourse: Course = {
  title: "",
  subtitle: "",
  description: "",
  image: "",
  level: "",
  schedule: "",
  duration: "",
  effort: "",
  language: "",
  certificate: false,
  tags: [],
  skills: [],
  outcomes: [],
  modules: [],
};

export function useCourseManager() {
  // Course state
  const [courses, setCourses] = useState<Course[]>([]);
  const [selected, setSelected] = useState<Course | null>(null);
  const [form, setForm] = useState<Course>(emptyCourse);
  const [tagInput, setTagInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [outcomeInput, setOutcomeInput] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showContentModal, setShowContentModal] = useState(false);
  const [editingContent, setEditingContent] = useState<{
    modIdx: number;
    lessonIdx: number;
    value: string;
  } | null>(null);

  // Package state
  const [packages, setPackages] = useState<CoursePackage[]>([]);
  const [editingPackage, setEditingPackage] = useState<CoursePackage | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);

  // UI state
  const [activeTab, setActiveTab] = useState("courses");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Map id course to standard - optimize later in backend
  const mapCourseData = (course: any) =>
    course.map((item: any) => ({ ...item, id: item.course_id }));

  // Load Courses
  useEffect(() => {
    setLoading(true);
    fetchAllCourses()
      .then((data) => {
        setCourses(mapCourseData(data));
        setError(null);
      })
      .catch((e) => {
        setError("Error during fetching courses: " + e.message);
        console.error("Failed to fetch course: ", e);
      })
      .finally(() => setLoading(false));
  }, []);

  // Load Package Course
  useEffect(() => {
    if (activeTab === "packages") {
      fetchAllPackages()
        .then(setPackages)
        .catch(() => setPackages([]));
    }
  }, [activeTab]);

  // Course handlers

  // Handle delete course
  const handleDelete = async (id: string) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa khóa học này?")) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await deleteCourse(id);
      setSuccess("Đã xóa khóa học!");
      const list = await fetchAllCourses();
      setCourses(mapCourseData(list));
      setSelected(null);
      setForm(emptyCourse);
    } catch (e: any) {
      setError("Lỗi khi xóa khóa học");
    } finally {
      setLoading(false);
    }
  };

  // Handle edit course
  const handleEdit = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCourseDetail(id);
      console.log(data);
      setSelected({ ...data, id: data.course_id });
      setForm({ ...data, id: data.course_id });
    } catch (e: any) {
      setError("Không thể tải thông tin khóa học");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  const handleModuleChange = (idx: number, field: string, value: string) => {
    setForm((f) => {
      const modules = [...f.modules];
      modules[idx] = { ...modules[idx], [field]: value };
      return { ...f, modules };
    });
  };
  const handleAddModule = () => {
    setForm((f) => ({
      ...f,
      modules: [...f.modules, { ...emptyModule, id: undefined }],
    }));
  };
  const handleRemoveModule = (idx: number) => {
    setForm((f) => ({ ...f, modules: f.modules.filter((_, i) => i !== idx) }));
  };

  const handleLessonChange = (
    modIdx: number,
    lessonIdx: number,
    field: string,
    value: string
  ) => {
    setForm((f) => {
      const modules = [...f.modules];
      const lessons = [...modules[modIdx].lessons];
      lessons[lessonIdx] = { ...lessons[lessonIdx], [field]: value };
      modules[modIdx] = { ...modules[modIdx], lessons };
      return { ...f, modules };
    });
  };
  const handleLessonContentChange = (
    modIdx: number,
    lessonIdx: number,
    field: string,
    value: string
  ) => {
    setForm((f) => {
      const modules = [...f.modules];
      const lessons = [...modules[modIdx].lessons];
      const content = { ...lessons[lessonIdx].content, [field]: value };
      lessons[lessonIdx] = { ...lessons[lessonIdx], content };
      modules[modIdx] = { ...modules[modIdx], lessons };
      return { ...f, modules };
    });
  };
  const handleAddLesson = (modIdx: number) => {
    setForm((f) => {
      const modules = [...f.modules];
      modules[modIdx] = {
        ...modules[modIdx],
        lessons: [
          ...modules[modIdx].lessons,
          { ...emptyLesson, id: undefined },
        ],
      };
      return { ...f, modules };
    });
  };
  const handleRemoveLesson = (modIdx: number, lessonIdx: number) => {
    setForm((f) => {
      const modules = [...f.modules];
      modules[modIdx] = {
        ...modules[modIdx],
        lessons: modules[modIdx].lessons.filter((_, i) => i !== lessonIdx),
      };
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
      modules: form.modules.map((mod) => {
        const isOldModule = mod.id && /^\d+$/.test(mod.id.toString());
        return {
          ...mod,
          id: isOldModule ? mod.id : undefined,
          lessons: mod.lessons.map((lesson) => {
            const isOldLesson = lesson.id && /^\d+$/.test(lesson.id.toString());
            return {
              ...lesson,
              id: isOldLesson ? lesson.id : undefined,
            };
          }),
        };
      }),
    };
    try {
      if (selected && selected.id) {
        await updateCourse(selected.id, cleanForm);
        setSuccess("Cập nhật thành công!");
      } else {
        await createCourse(cleanForm);
        setSuccess("Tạo mới thành công!");
      }
      const list = await fetchAllCourses();
      console.log(editingContent);
      setCourses(mapCourseData(list));
      setSelected(null);
      setForm(emptyCourse);
    } catch (e: any) {
      setError("Lỗi khi lưu khóa học");
    } finally {
      setLoading(false);
    }
  };

  // Package handlers
  const handleCreateOrUpdatePackage = async (data: {
    title: string;
    description: string;
    courses: string[];
  }) => {
    try {
      setLoading(true);
      setError("");
      const course_ids = data.courses.map((id) => Number(id));
      if (editingPackage) {
        await updatePackage(editingPackage.id, {
          title: data.title,
          description: data.description,
          course_ids,
        });
        setSuccess("Cập nhật gói khóa học thành công!");
      } else {
        await createPackage({
          title: data.title,
          description: data.description,
          course_ids,
        });
        setSuccess("Tạo gói khóa học thành công!");
      }
      const pkgs = await fetchAllPackages();
      setPackages(pkgs);
      setModalOpen(false);
      setEditingPackage(null);
    } catch (e: any) {
      setError("Lỗi khi lưu gói khóa học");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePackage = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa gói này?")) return;
    try {
      setLoading(true);
      await deletePackage(id);
      setSuccess("Đã xóa gói khóa học!");
      const pkgs = await fetchAllPackages();
      setPackages(pkgs);
    } catch (e: any) {
      setError("Lỗi khi xóa gói khóa học");
    } finally {
      setLoading(false);
    }
  };

  return {
    courses,
    selected,
    setSelected,
    form,
    setForm,
    tagInput,
    setTagInput,
    skillInput,
    setSkillInput,
    outcomeInput,
    setOutcomeInput,
    showModal,
    setShowModal,
    showContentModal,
    setShowContentModal,
    editingContent,
    setEditingContent,
    packages,
    editingPackage,
    setEditingPackage,
    modalOpen,
    setModalOpen,
    activeTab,
    setActiveTab,
    loading,
    error,
    success,
    handleDelete,
    handleEdit,
    handleChange,
    handleModuleChange,
    handleAddModule,
    handleRemoveModule,
    handleLessonChange,
    handleLessonContentChange,
    handleAddLesson,
    handleRemoveLesson,
    handleSubmit,
    handleCreateOrUpdatePackage,
    handleDeletePackage,
    uploadLessonFile,
    emptyCourse,
  };
}
