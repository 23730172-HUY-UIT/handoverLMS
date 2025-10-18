import React, { useEffect, useState } from 'react';
import { fetchAllNews, createNews, updateNews, deleteNews } from '@/learnerApi/newsApi';
import { useNavigate } from 'react-router-dom';

export default function NewsListPage() {
  const [news, setNews] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<any>({ title: '', summary: '', content: '', image: '', author: '' });
  const [selected, setSelected] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  // Giả lập kiểm tra quyền admin (có thể lấy từ localStorage, cookie, hoặc context)
  const isAdmin = localStorage.getItem('role') === 'admin';

  const reload = () => fetchAllNews().then(setNews);

  useEffect(() => { reload(); }, []);

  const handleEdit = (item: any) => {
    setSelected(item);
    setForm({ ...item });
    setShowModal(true);
  };
  const handleDelete = async (id: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa bài báo này?')) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await deleteNews(id);
      setSuccess('Đã xóa bài báo!');
      reload();
    } catch {
      setError('Lỗi khi xóa bài báo');
    } finally {
      setLoading(false);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      if (selected && selected.id) {
        await updateNews(selected.id, form);
        setSuccess('Cập nhật thành công!');
      } else {
        await createNews(form);
        setSuccess('Tạo mới thành công!');
      }
      reload();
      setSelected(null);
      setForm({ title: '', summary: '', content: '', image: '', author: '' });
      setShowModal(false);
    } catch {
      setError('Lỗi khi lưu bài báo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-green-700">Tin tức mới nhất</h1>
      {isAdmin && (
        <button className="bg-gradient-to-r from-green-400 to-lime-500 text-white px-6 py-2 rounded shadow hover:scale-105 transition mb-4" onClick={() => { setSelected(null); setForm({ title: '', summary: '', content: '', image: '', author: '' }); setShowModal(true); }}>
          Thêm mới bài báo
        </button>
      )}
      {loading && <div>Đang tải...</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">{success}</div>}
      <div className="grid gap-6">
        {news.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-lg transition group relative" onClick={() => navigate(`/news/${item.id}`)}>
            <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded mb-3" />
            <h2 className="text-xl font-bold text-green-700 mb-2">{item.title}</h2>
            <p className="text-gray-700 mb-2">{item.summary}</p>
            <div className="text-gray-500 text-sm">{item.author} - {new Date(item.created_at).toLocaleDateString()}</div>
            {isAdmin && (
              <div className="absolute top-2 right-2 flex gap-2 opacity-80 group-hover:opacity-100">
                <button className="text-blue-600 underline font-medium" onClick={e => { e.stopPropagation(); handleEdit(item); }}>Sửa</button>
                <button className="text-red-500 underline font-medium" onClick={e => { e.stopPropagation(); handleDelete(item.id); }}>Xóa</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-3xl relative animate-fadeIn overflow-y-auto max-h-[95vh]">
            <button className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500" onClick={() => setShowModal(false)}>&times;</button>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-semibold">Tiêu đề</label>
                <input name="title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full border rounded p-2" required />
              </div>
              <div>
                <label className="block font-semibold">Tóm tắt</label>
                <textarea name="summary" value={form.summary} onChange={e => setForm(f => ({ ...f, summary: e.target.value }))} className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block font-semibold">Nội dung</label>
                <textarea name="content" value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} className="w-full border rounded p-2" rows={8} />
              </div>
              <div>
                <label className="block font-semibold">Ảnh</label>
                <input name="image" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block font-semibold">Tác giả</label>
                <input name="author" value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} className="w-full border rounded p-2" />
              </div>
              <button type="submit" className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition text-lg">
                {selected ? 'Cập nhật' : 'Tạo mới'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
