import React from "react";
import CreatePackageModal from "../modules/CreatePackageModal";
import ModalCourse from "../modules/CreateCourse";
import { useCourseManager } from "../../hooks/useCourseManager";
import { Course } from "@/type.ts";

const tabs = [
  { key: "courses", label: "Khóa học" },
  { key: "packages", label: "Gói khóa học" },
  { key: "assign", label: "Gán khóa học" },
];

export default function AdminCoursesPage() {
  const courseManager = useCourseManager();
  const {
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
  } = courseManager;

  // State cho tab gán khóa học
  const [selectedCourses, setSelectedCourses] = React.useState<string[]>([]);
  const [selectedUsers, setSelectedUsers] = React.useState<string[]>([]);
  const [selectedDate, setSelectedDate] = React.useState<string>("");
  // TODO: lấy danh sách học viên và khóa học từ API
  const dummyCourses = courses;
  const dummyUsers = [
    { id: "1", name: "Nguyễn Văn A" },
    { id: "2", name: "Trần Thị B" },
    { id: "3", name: "Lê Văn C" },
  ];
  const handleAssignCourses = () => {
    // TODO: gọi API tạo lịch học/gán khóa học
    alert(
      `Gán các khóa học ${selectedCourses.join(
        ", "
      )} cho học viên ${selectedUsers.join(", ")} vào ngày ${selectedDate}`
    );
    // Reset form
    setSelectedCourses([]);
    setSelectedUsers([]);
    setSelectedDate("");
  };
  // export default function AdminCoursesPage() {
  //   const courseManager = useCourseManager();
  //   const {
  //     courses,
  //     selected,
  //     setSelected,
  //     form,
  //     setForm,
  //     tagInput,
  //     setTagInput,
  //     skillInput,
  //     setSkillInput,
  //     outcomeInput,
  //     setOutcomeInput,
  //     showModal,
  //     setShowModal,
  //     showContentModal,
  //     setShowContentModal,
  //     editingContent,
  //     setEditingContent,
  //     packages,
  //     editingPackage,
  //     setEditingPackage,
  //     modalOpen,
  //     setModalOpen,
  //     activeTab,
  //     setActiveTab,
  //     loading,
  //     error,
  //     success,
  //     handleDelete,
  //     handleEdit,
  //     handleChange,
  //     handleModuleChange,
  //     handleAddModule,
  //     handleRemoveModule,
  //     handleLessonChange,
  //     handleLessonContentChange,
  //     handleAddLesson,
  //     handleRemoveLesson,
  //     handleSubmit,
  //     handleCreateOrUpdatePackage,
  //     handleDeletePackage,
  //     uploadLessonFile,
  //     emptyCourse,
  //   } = courseManager;

  // State cho tab gán khóa học
  // const [selectedCourses, setSelectedCourses] = React.useState<string[]>([]);
  // const [selectedUsers, setSelectedUsers] = React.useState<string[]>([]);
  // const [selectedDate, setSelectedDate] = React.useState<string>("");
  // // TODO: lấy danh sách học viên và khóa học từ API
  // const dummyCourses = courses;
  // const dummyUsers = [
  //   { id: "1", name: "Nguyễn Văn A" },
  //   { id: "2", name: "Trần Thị B" },
  //   { id: "3", name: "Lê Văn C" },
  // ];
  // const handleAssignCourses = () => {
  //   // TODO: gọi API tạo lịch học/gán khóa học
  //   alert(
  //     `Gán các khóa học ${selectedCourses.join(", ")} cho học viên ${selectedUsers.join(", ")} vào ngày ${selectedDate}`
  //   );
  //   // Reset form
  //   setSelectedCourses([]);
  //   setSelectedUsers([]);
  //   setSelectedDate("");
  // };

  const handleEditAndOpenModal = async (id: string) => {
    await handleEdit(id);
    setShowModal(true);
  };

  const [openAssgCourseModal, setOpenAssgCourseModal] = React.useState(false);
  const handleOpenCourseAssignModal = () => {
    setOpenAssgCourseModal(true);
  };

  const handleCloseCourseAssignModal = () => {
    setOpenAssgCourseModal(false);
  };

  // const [open, setOpen] = React.useState(false);
  // const handleOpen = () => {
  //   setOpen(true);
  // };
  // const handleClose = () => {
  //   setOpen(false);
  // };
  return (
    <div className="p-8 max-w-8xl mx-auto">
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

      {activeTab === "assign" && (
        <div className="bg-white rounded shadow p-8 text-gray-700 w-full">
          <div className="text-2xl font-bold mb-6 text-green-700">
            Gán khóa học cho học viên
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-2">Chọn khóa học:</label>

            <select
              multiple
              value={selectedCourses}
              onChange={(e) =>
                setSelectedCourses(
                  Array.from(e.target.selectedOptions, (opt) => opt.value)
                )
              }
              className="w-full border rounded p-2"
            >
              {dummyCourses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-2">Chọn học viên:</label>
            <select
              multiple
              value={selectedUsers}
              onChange={(e) =>
                setSelectedUsers(
                  Array.from(e.target.selectedOptions, (opt) => opt.value)
                )
              }
              className="w-full border rounded p-2"
            >
              {dummyUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-2">
              Chọn ngày bắt đầu:
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border rounded p-2 w-full"
            />
          </div>
          <button
            className="px-5 py-2 bg-gradient-to-r from-green-400 to-lime-500 text-white rounded-lg shadow font-semibold hover:scale-105 transition"
            onClick={handleAssignCourses}
          >
            Tạo lịch học & gán khóa học
          </button>
        </div>
      )}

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
                      handleEditAndOpenModal(course.id!);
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
            <h2 className="text-xl font-bold mb-4 text-green-700">
              Danh sách gói khóa học
            </h2>
            {packages.length === 0 ? (
              <div className="text-gray-500">Chưa có gói khóa học nào.</div>
            ) : (
              <ul className="divide-y">
                {packages.map((pkg) => (
                  <li key={pkg.id} className="py-3 px-2 flex flex-col gap-1">
                    <span className="font-semibold text-green-700">
                      {pkg.title}
                    </span>
                    <span className="text-gray-600">{pkg.description}</span>
                    <span className="text-xs text-gray-400">Khóa học:</span>
                    <ul className="ml-4 list-disc text-sm text-gray-700">
                      {pkg.course_ids.map((cid) => {
                        const course = courses.find(
                          (c) => String(c.id) === String(cid)
                        );
                        return course ? (
                          <li key={cid}>{course.title}</li>
                        ) : (
                          <li key={cid} className="text-red-400">
                            Không tìm thấy khóa học (ID: {cid})
                          </li>
                        );
                      })}
                    </ul>
                    <div className="flex gap-2 mt-2">
                      <button
                        className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                        onClick={() => {
                          if (!modalOpen) {
                            setEditingPackage(pkg);
                            setModalOpen(true);
                            console.log(1);
                            console.log(pkg.title);
                          }
                        }}
                      >
                        Sửa
                      </button>
                      <button
                        className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                        onClick={() => handleDeletePackage(pkg.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Modal form thêm/sửa gói khóa học */}
          <CreatePackageModal
            open={modalOpen}
            onClose={() => {
              setModalOpen(false);
              setTimeout(() => setEditingPackage(null), 300); // Đợi modal đóng hoàn toàn mới reset editingPackage
            }}
            onCreate={handleCreateOrUpdatePackage}
            availableCourses={courses.map((c) => ({
              id: c.id!,
              title: c.title,
            }))}
            packageData={
              editingPackage
                ? {
                    title: editingPackage.title,
                    description: editingPackage.description,
                    courses: editingPackage.course_ids.map(String),
                  }
                : undefined
            }
          />
        </div>
      )}

      {/* Modal form thêm/sửa khóa học */}
      <ModalCourse
        open={showModal}
        onClose={() => setShowModal(false)}
        form={form}
        setForm={setForm}
        selected={selected}
        handleChange={handleChange}
        tagInput={tagInput}
        setTagInput={setTagInput}
        skillInput={skillInput}
        setSkillInput={setSkillInput}
        outcomeInput={outcomeInput}
        setOutcomeInput={setOutcomeInput}
        handleSubmit={handleSubmit}
        showContentModal={showContentModal}
        setShowContentModal={setShowContentModal}
        editingContent={editingContent}
        setEditingContent={setEditingContent}
        handleModuleChange={handleModuleChange}
        handleAddModule={handleAddModule}
        handleRemoveModule={handleRemoveModule}
        handleLessonChange={handleLessonChange}
        handleLessonContentChange={handleLessonContentChange}
        handleAddLesson={handleAddLesson}
        handleRemoveLesson={handleRemoveLesson}
        uploadLessonFile={uploadLessonFile}
        emptyCourse={emptyCourse}
        success={success}
      />
    </div>
  );
}
