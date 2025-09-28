import React, { useState } from "react";
import { useAppDispatch } from "../hooks/useRedux";
import { addBook } from "../apis/book.api";

export default function BookInput() {
  const [isShowModal, setIsShowModal] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [year, setYear] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isShowError, setIsShowError] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setYear(null);
    setCategory("");
  };

  const handleOpenModal = () => {
    setIsShowModal(true);
  };
  const handleCloseModal = () => {
    setIsShowModal(false);
    resetForm();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "title") setTitle(value);
    if (name === "author") setAuthor(value);
    if (name === "year") setYear(+value);
    if (name === "category") setCategory(value);
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !year || !category) {
      setError("Vui lòng nhập đầy đủ thông tin");
      setIsShowError(true);
    } else {
      dispatch(
        addBook({
            id: Math.ceil(Math.random() * 100000),
            title,
            author,
            year,
            category,
        })
      );
      setIsShowModal(false);
      setError("");
      setIsShowError(false);
      resetForm();
    }
  };

  return (
    <div>
      <button
        onClick={handleOpenModal}
        className="bg-blue-500 px-3 py-1 rounded text-white hover:bg-blue-600 cursor-pointer"
      >
        ADD BOOK
      </button>
      {isShowModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleAddBook}
            className="bg-white p-5 flex flex-col gap-5 min-w-[400px] rounded"
          >
            <div className="flex justify-between">
              <p>Add Book</p>
              <p
                className="cursor-pointer hover:text-gray-500"
                onClick={handleCloseModal}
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
                onChange={handleChange}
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
                onChange={handleChange}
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
                onChange={handleChange}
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
                onChange={handleChange}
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
            {isShowError && <p className="text-red-500">{error}</p>}
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCloseModal}
                className="border rounded px-3 py-1 border-blue-500 text-blue-500 cursor-pointer hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                onClick={handleAddBook}
                className="rounded bg-blue-500 text-white px-3 py-1 cursor-pointer hover:bg-blue-600"
              >
                Thêm
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}