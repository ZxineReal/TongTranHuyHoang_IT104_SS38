import React, { useState } from "react";
import type { Book } from "../interfaces/book.interface";
import { Pencil, Trash2 } from "lucide-react";
import { useAppDispatch } from "../hooks/useRedux";
import { deleteBook, updateBook } from "../apis/book.api";

type BookTypes = {
  book: Book;
};

export default function BookItem({ book }: BookTypes) {
  const [isShowDeleteModal, setIsShowDeleteModal] = useState<boolean>(false);
  const [isShowEditModal, setIsShowEditModal] = useState<boolean>(false);
  const [title, setTitle] = useState<string>(book.title);
  const [author, setAuthor] = useState<string>(book.author);
  const [year, setYear] = useState<number | null>(book.year);
  const [category, setCategory] = useState<string>(book.category);
  const [error, setError] = useState<string>("");
  const dispatch = useAppDispatch();

  const handleOpenDeleteModal = () => {
    setIsShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setIsShowDeleteModal(false);
  };

  const handleOpenEditModal = () => {
    setTitle(book.title);
    setAuthor(book.author);
    setYear(book.year);
    setCategory(book.category);
    setIsShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setIsShowEditModal(false);
    setError("");
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteBook(book.id)).unwrap();
      setIsShowDeleteModal(false);
    } catch (err) {
      setError("Không thể xóa sách. Vui lòng thử lại.");
      console.log(err);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || year === null || year === undefined || isNaN(year) || !category) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    try {
      await dispatch(
        updateBook({
          id: book.id,
          title,
          author,
          year,
          category,
        })
      ).unwrap();
      setIsShowEditModal(false);
      setError("");
    } catch (err) {
      setError("Không thể cập nhật sách. Vui lòng thử lại.");
      console.log(err);
    }
  };

  return (
    <div>
      <div
        className="flex flex-row justify-between bg-white p-3 rounded items-center"
        key={book.id}
      >
        <div>
          <p className="font-bold text-gray-500">{book.title}</p>
          <p className="text-[10px] text-gray-500">
            Author: {book.author} - Year: {book.year} - Category: {book.category}
          </p>
        </div>
        <div className="flex gap-1">
          <Pencil
            onClick={handleOpenEditModal}
            color="gray"
            size={18}
            className="cursor-pointer"
          />
          <Trash2
            onClick={handleOpenDeleteModal}
            color="gray"
            size={18}
            className="cursor-pointer"
          />
        </div>
      </div>

      {isShowDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center w-screen h-screen items-center z-50">
          <div className="bg-white p-5 flex flex-col gap-5 min-w-[500px] rounded">
            <div className="flex justify-between">
              <p>Xác nhận xóa</p>
              <p
                className="cursor-pointer hover:text-gray-500"
                onClick={handleCloseDeleteModal}
              >
                X
              </p>
            </div>
            <div>
              <p className="flex gap-1">
                Bạn có chắc muốn xóa sách{" "}
                <p className="font-bold">{book.title}</p> không?
              </p>
              {error && <p className="text-red-500">{error}</p>}
            </div>
            <div className="flex justify-end gap-3">
              <button
                className="border border-blue-500 text-blue-500 px-3 py-1 rounded cursor-pointer hover:bg-blue-50"
                onClick={handleCloseDeleteModal}
              >
                Hủy
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white py-1 px-3 rounded cursor-pointer hover:bg-red-600"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {isShowEditModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleUpdate}
            className="bg-white p-5 flex flex-col gap-5 min-w-[400px] rounded"
          >
            <div className="flex justify-between">
              <p>Chỉnh sửa sách</p>
              <p
                className="cursor-pointer hover:text-gray-500"
                onClick={handleCloseEditModal}
              >
                X
              </p>
            </div>
            <div className="relative flex">
              <label htmlFor="title" className="absolute -top-3 ml-2 bg-white">
                Title
              </label>
              <input
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                className="border rounded px-3 py-1.5 w-[100%] focus:outline-blue-500"
              />
            </div>
            <div className="relative flex">
              <label htmlFor="author" className="absolute -top-3 ml-2 bg-white">
                Author
              </label>
              <input
                name="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                type="text"
                className="border rounded px-3 py-1.5 w-[100%] focus:outline-blue-500"
              />
            </div>
            <div className="relative flex">
              <label htmlFor="year" className="absolute -top-3 ml-2 bg-white">
                Year
              </label>
              <input
                name="year"
                value={year ?? ""}
                onChange={(e) => setYear(+e.target.value)}
                type="number"
                className="border rounded px-3 py-1.5 w-[100%] focus:outline-blue-500"
              />
            </div>
            <div className="relative flex">
              <label htmlFor="category" className="absolute -top-3 ml-2 bg-white">
                Category
              </label>
              <select
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded px-3 py-1.5 w-[100%] focus:outline-blue-500"
              >
                <option value="">Select Category</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
              </select>
            </div>
            {error && <p className="text-red-500">{error}</p>}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCloseEditModal}
                className="border rounded px-3 py-1 border-blue-500 text-blue-500 cursor-pointer hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded bg-blue-500 text-white px-3 py-1 cursor-pointer hover:bg-blue-600"
              >
                Cập nhật
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}