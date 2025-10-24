import React, { useEffect, useState } from "react";
import {
  fetchAllNews,
  createNews,
  updateNews,
  deleteNews,
} from "../../adminApi/newsApi";

import LessonContentEditor from "@/src/components/LessonContentEditor.tsx";
const emptyNews = {
  title: "",
  summary: "",
  content: "",
  image: "",
  author: "",
};

export default function AdminNewsPage() {
  const [newsList, setNewsList] = useState<any[]>([]);
  const [form, setForm] = useState<any>(emptyNews);
  const [selected, setSelected] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [openContenModal, setOpenContenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

    const mapped =  (data) => data.map((item: any) => ({ ...item, id: item.news_id }));
  useEffect(() => {
    fetchAllNews().then((data)=> {
        setNewsList(mapped(data));
    });
  }, []);

  const handleEdit = (item: any) => {
    setSelected(item);
    console.log(item);
    console.log(selected.id);
    setForm({ ...item });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bài báo này?")) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await deleteNews(id);
      setSuccess("Đã xóa bài báo!");
      setNewsList(mapped( await fetchAllNews()));
      setSelected(null);
      setForm(emptyNews);
    } catch {
      setError("Lỗi khi xóa bài báo");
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
      if (form.id ) {
        await updateNews(form.id, form);
        setSuccess("Cập nhật thành công!");
      } else {
        await createNews(form);
        setSuccess("Tạo mới thành công!");
      }
      setNewsList(mapped(await fetchAllNews()) );
      setSelected(null);
      setForm(emptyNews);
      setShowModal(false);
    } catch {
      setError("Lỗi khi lưu bài báo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Quản lý tin tức
      </h1>
      {loading && <div>Đang tải...</div>}
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">{success}</div>}
      <button
        className="bg-gradient-to-r from-green-400 to-lime-500 text-white px-6 py-2 rounded shadow hover:scale-105 transition mb-4"
        onClick={() => {
          setSelected(null);
          setForm(emptyNews);
          setShowModal(true);
        }}
      >
        Thêm mới bài báo
      </button>
      <ul className="divide-y bg-white rounded shadow">
        {newsList.map((item) => (
          <li
            key={item.id}
            className="py-3 px-4 flex items-center justify-between hover:bg-lime-50"
          >
            <span className="font-semibold text-green-700">{item.title}</span>
            <div className="flex gap-2">
              <button
                className="text-blue-600 underline font-medium"
                onClick={() => handleEdit(item)}
              >
                Sửa
              </button>
              <button
                className="text-red-500 underline font-medium"
                onClick={() => handleDelete(item.id)}
              >
                Xóa
              </button>
            </div>
          </li>
        ))}
      </ul>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-3xl relative animate-fadeIn overflow-y-auto max-h-[95vh]">
            <button
              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-semibold">Tiêu đề</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold">Tóm tắt</label>
                <textarea
                  name="summary"
                  value={form.summary}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, summary: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <div>
                <label className="block font-semibold">Nội dung</label>
                {/*<textarea*/}
                {/*  name="content"*/}
                {/*  value={form.content}*/}
                {/*  // onChange={(e) =>*/}
                {/*  //   setForm((f) => ({ ...f, content: e.target.value }))*/}
                {/*  // }*/}
                {/*  className="w-full border rounded p-2"*/}
                {/*  rows={8}*/}
                {/*  onClick={() => setOpenContenModal(true)}*/}
                {/*/>*/}
                {/*  {openContenModal &&  (*/}
                {/*      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">*/}
                {/*          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-4xl relative animate-fadeIn overflow-y-auto max-h-[98vh]">*/}

                {/*          <button*/}
                {/*              className="absolute top-3 right-3 text-2xl text-gray-400 hover:text-red-500"*/}
                {/*              onClick={() => setOpenContenModal(false)}*/}
                {/*          >*/}
                {/*              &times;*/}
                {/*          </button>*/}
                      <LessonContentEditor
                          name={"content"}
                          value={
                              typeof form.content === "string"
                                  ? form.content
                                  : ""
                          }
                          // name={"content"}
                          // onChange={(e) =>
                          //     setForm((f) => ({ ...f, content: e.target.value }))
                          // }
                          style={{ minHeight: 150, background: "#fff" }}
                          onChange={(val) => {
                              setForm((prev: any) =>
                                  prev ? { ...prev, content: val || "" } : prev
                              );
                          }}
                      />

                  {/*        </div>*/}
                  {/*    </div>*/}
                  {/*)*/}
                  {/*}*/}

              </div>
              <div>
                <label className="block font-semibold">Ảnh</label>
                <input
                  name="image"
                  value={form.image}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, image: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <div>
                <label className="block font-semibold">Tác giả</label>
                <input
                  name="author"
                  value={form.author}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, author: e.target.value }))
                  }
                  className="w-full border rounded p-2"
                />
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
    </div>
  );
}
