import React, { useState } from 'react';
import { FaBoxOpen, FaBook, FaTimes } from 'react-icons/fa';

interface CreatePackageModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { title: string; description: string; courses: string[] }) => void;
  availableCourses: Array<{ id: string; title: string }>;
  packageData?: { title: string; description: string; courses: string[] };
}

const CreatePackageModal: React.FC<CreatePackageModalProps> = ({ open, onClose, onCreate, availableCourses, packageData }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  // Chứa các khóa học đã chọn: [{id, title}]
  const [selectedCourses, setSelectedCourses] = useState<Array<{id: string, title: string}>>([]);
  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Khi packageData thay đổi (mở modal sửa), đồng bộ lại state
  // Khi packageData thay đổi (edit/create), đồng bộ lại state
  // Khi packageData thay đổi (chỉ khi sửa), đồng bộ lại state
  React.useEffect(() => {
    if (packageData) {
      setTitle(packageData.title);
      setDescription(packageData.description);
      // Tìm ra các khóa học đã chọn (id, title)
      const selected = packageData.courses
        .map(id => availableCourses.find(c => String(c.id) === String(id)))
        .filter(Boolean) as Array<{id: string, title: string}>;
      setSelectedCourses(selected);
      console.log('Modal edit packageData:', packageData);
    }
  }, [packageData, availableCourses]);

  // Reset state khi đóng modal (Hủy)
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setSelectedCourses([]);
    setSearch('');
    setDropdownOpen(false);
    onClose();
    // Nếu có packageData, reset lại sau khi modal đóng
    // Đảm bảo reset cả khi đang ở chế độ sửa
    setTimeout(() => {
      setTitle('');
      setDescription('');
      setSelectedCourses([]);
      setSearch('');
      setDropdownOpen(false);
    }, 300);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-xl relative animate-fadein">
  <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl"><FaTimes /></button>
        <div className="flex items-center gap-3 mb-6">
          <FaBoxOpen className="text-green-600 text-3xl" />
          <h2 className="text-2xl font-bold text-gray-900">Tạo gói khóa học</h2>
        </div>
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-gray-700">Tiêu đề</label>
          <input value={title} onChange={e => setTitle(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-green-400" placeholder="Nhập tiêu đề gói..." />
        </div>
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-gray-700">Mô tả</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-green-400" rows={3} placeholder="Nhập mô tả..." />
        </div>
        <div className="mb-6">
          <label className="block font-semibold mb-2 text-gray-700">Chọn các khóa học</label>
          <div className="relative mb-3">
            <input
              type="text"
              value={search}
              onChange={e => { setSearch(e.target.value); setDropdownOpen(true); }}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-2 text-base focus:outline-none focus:border-green-400"
              placeholder="Tìm kiếm khóa học..."
            />
            {dropdownOpen && search.trim() && (
              <div className="absolute left-0 right-0 top-full z-10 bg-white border border-gray-200 rounded-lg shadow max-h-60 overflow-y-auto mt-1">
                {availableCourses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) && !selectedCourses.some(sel => sel.id === c.id)).length === 0 ? (
                  <div className="p-3 text-gray-400">Không tìm thấy khóa học phù hợp.</div>
                ) : (
                  availableCourses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) && !selectedCourses.some(sel => sel.id === c.id)).map(course => (
                    <div
                      key={course.id}
                      className="p-3 cursor-pointer hover:bg-green-50 flex items-center gap-2"
                      onMouseDown={() => {
                        setSelectedCourses([...selectedCourses, { id: course.id, title: course.title }]);
                        setSearch('');
                        setDropdownOpen(false);
                      }}
                    >
                      <FaBook className="text-green-500" />
                      <span className="font-medium text-gray-800">{course.title}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedCourses.map(course => (
              <label key={course.id} className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-colors border-green-500 bg-green-50`}>
                <input
                  type="checkbox"
                  checked={true}
                  onChange={e => {
                    if (!e.target.checked) setSelectedCourses(selectedCourses.filter(sel => sel.id !== course.id));
                  }}
                  className="accent-green-600 w-5 h-5"
                />
                <FaBook className="text-green-500" />
                <span className="font-medium text-gray-800">{course.title}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-8">
          <button onClick={handleClose} className="px-5 py-2 bg-gray-200 rounded-lg text-gray-700 font-semibold hover:bg-gray-300">Hủy</button>
          <button
            onClick={() => {
              onCreate({ title, description, courses: selectedCourses.map(c => c.id) });
              // Reset form sau khi submit
              setTitle('');
              setDescription('');
              setSelectedCourses([]);
              setSearch('');
              setDropdownOpen(false);
            }}
            className="px-5 py-2 bg-green-600 text-white rounded-lg font-semibold shadow hover:bg-green-700"
          >
            {packageData ? 'Sửa' : 'Tạo gói'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePackageModal;
