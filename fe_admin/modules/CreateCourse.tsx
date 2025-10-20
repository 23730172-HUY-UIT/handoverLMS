import React from "react";
import LessonContentEditor from "../src/components/LessonContentEditor";
import { Course } from "@/type.ts";

interface CreateCourseProps {
  open: boolean;
  onClose: () => void;
  form: Course;
  setForm: (f: Course) => void;
  selected: Course | null;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  tagInput: string;
  setTagInput: (s: string) => void;
  skillInput: string;
  setSkillInput: (s: string) => void;
  outcomeInput: string;
  setOutcomeInput: (s: string) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  showContentModal: boolean;
  setShowContentModal: (b: boolean) => void;
  editingContent: any;
  setEditingContent: (c: any) => void;
  handleModuleChange: (idx: number, field: string, value: string) => void;
  handleAddModule: () => void;
  handleRemoveModule: (idx: number) => void;
  handleLessonChange: (
    modIdx: number,
    lessonIdx: number,
    field: string,
    value: string
  ) => void;
  handleLessonContentChange: (
    modIdx: number,
    lessonIdx: number,
    field: string,
    value: string
  ) => void;
  handleAddLesson: (modIdx: number) => void;
  handleRemoveLesson: (modIdx: number, lessonIdx: number) => void;
  uploadLessonFile: (file: File) => Promise<string>;
  emptyCourse: Course;
  success: string | null;
}

const ModalCourse: React.FC<CreateCourseProps> = ({
  open,
  onClose,
  form,
  setForm,
  selected,
  handleChange,
  tagInput,
  setTagInput,
  skillInput,
  setSkillInput,
  outcomeInput,
  setOutcomeInput,
  handleSubmit,
  showContentModal,
  setShowContentModal,
  editingContent,
  setEditingContent,
  handleModuleChange,
  handleAddModule,
  handleRemoveModule,
  handleLessonChange,
  handleLessonContentChange,
  handleAddLesson,
  handleRemoveLesson,
  uploadLessonFile,
  emptyCourse,
  success,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-5xl relative animate-fadeIn overflow-y-auto max-h-[95vh]">
        <button
          className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
          onClick={onClose}
        >
          &times;
        </button>
        <form
          onSubmit={async (e) => {
            await handleSubmit(e);
            setTimeout(onClose, 100);
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      onClick={() => {
                        const newTags =
                          form.tags?.filter((_, i) => i !== idx) || [];
                        setForm({ ...form, tags: newTags });
                      }}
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
                      if (!form.tags?.includes(tagInput.trim())) {
                        setForm({
                          ...form,
                          tags: [...(form.tags || []), tagInput.trim()],
                        });
                      }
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
                    ) {
                      setForm({
                        ...form,
                        tags: [...(form.tags || []), tagInput.trim()],
                      });
                    }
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
                      onClick={() => {
                        const newSkills =
                          form.skills?.filter((_, i) => i !== idx) || [];
                        setForm({ ...form, skills: newSkills });
                      }}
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
                      if (!form.skills?.includes(skillInput.trim())) {
                        setForm({
                          ...form,
                          skills: [...(form.skills || []), skillInput.trim()],
                        });
                      }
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
                    ) {
                      setForm({
                        ...form,
                        skills: [...(form.skills || []), skillInput.trim()],
                      });
                    }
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
                      onClick={() => {
                        const newOutcomes =
                          form.outcomes?.filter((_, i) => i !== idx) || [];
                        setForm({ ...form, outcomes: newOutcomes });
                      }}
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
                      if (!form.outcomes?.includes(outcomeInput.trim())) {
                        setForm({
                          ...form,
                          outcomes: [
                            ...(form.outcomes || []),
                            outcomeInput.trim(),
                          ],
                        });
                      }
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
                    ) {
                      setForm({
                        ...form,
                        outcomes: [
                          ...(form.outcomes || []),
                          outcomeInput.trim(),
                        ],
                      });
                    }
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
            <LessonContentEditor
              value={
                typeof editingContent.value === "string"
                  ? editingContent.value
                  : ""
              }
              onChange={(val) => {
                setEditingContent((ec: any) =>
                  ec ? { ...ec, value: val || "" } : ec
                );
              }}
              style={{ minHeight: 200, background: "#fff" }}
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
    </div>
  );
};

export default ModalCourse;
