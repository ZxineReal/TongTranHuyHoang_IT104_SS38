import React, { useState } from "react";
import { useAppDispatch } from "../hooks/useRedux";
import { filterBooks } from "../redux/slices/book.slice";

export default function BookFilter() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("title-asc");
  const dispatch = useAppDispatch();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    dispatch(filterBooks({
        searchTerm: value, categoryFilter, sortBy,
    }));
  };

  const handleCategoryFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setCategoryFilter(value);
    dispatch(filterBooks({
        searchTerm, categoryFilter: value, sortBy,
    }));
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSortBy(value);
    dispatch(filterBooks({
        searchTerm, categoryFilter, sortBy: value,
    }));
  };

  const handleClear = () => {
    setSearchTerm("");
    setCategoryFilter("");
    setSortBy("title-asc");
    dispatch(filterBooks({
        searchTerm: "", categoryFilter: "", sortBy: "title-asc",
    }));
  };

  return (
    <div>
      <div className="flex gap-3 bg-white p-4 rounded-2xl shadow-md items-center">
        <input
          className="border-gray-500 border rounded px-3 py-1 flex-1"
          type="text"
          placeholder="Tìm theo tiêu đề hoặc tác giả"
          value={searchTerm}
          onChange={handleSearch}
        />
        <div className="relative flex">
          <label className="absolute -top-3 text-sm ml-2 bg-white" htmlFor="category">
            Thể loại
          </label>
          <select
            className="border border-gray-500 px-3 py-1 rounded cursor-pointer"
            name="category"
            id="category"
            value={categoryFilter}
            onChange={handleCategoryFilter}
          >
            <option value="">Tất cả</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
            <option value="Biography">Biography</option>
          </select>
        </div>
        <div className="relative flex">
          <label className="absolute -top-3 text-sm ml-2 bg-white" htmlFor="sort">
            Sắp xếp
          </label>
          <select
            className="border border-gray-500 px-3 py-1 rounded cursor-pointer"
            name="sort"
            id="sort"
            value={sortBy}
            onChange={handleSort}
          >
            <option value="title-asc">Tiêu đề A-Z</option>
            <option value="title-desc">Tiêu đề Z-A</option>
            <option value="author-asc">Tác giả A-Z</option>
            <option value="author-desc">Tác giả Z-A</option>
            <option value="year-asc">Năm Tăng</option>
            <option value="year-desc">Năm Giảm</option>
          </select>
        </div>
        <button
          className="border border-blue-500 px-3 py-1 text-blue-500 rounded hover:bg-blue-500 hover:text-white cursor-pointer"
          onClick={handleClear}
        >
          CLEAR
        </button>
      </div>
    </div>
  );
}