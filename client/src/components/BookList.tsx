import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { getAllBooks } from "../apis/book.api";
import { HashLoader } from "react-spinners";
import BookItem from "./BookItem";

export default function BookList() {
  const {
    filteredData: books,
    error,
    status,
  } = useAppSelector((store) => store.book);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllBooks());
  }, [dispatch]);

  if (error) return <h1>Đã có lỗi xảy ra, xin vui lòng kiểm tra lại</h1>;
  return (
    <div className="grid grid-cols-2 gap-3">
      {status === "pending" && (
        <div className="flex justify-center col-span-2">
          <HashLoader color="#2B7FFF" />
        </div>
      )}
      {books.length === 0 && status !== "pending" && (
        <p className="col-span-2 text-center text-gray-500">Không tìm thấy sách nào</p>
      )}
      {books.map((b) => (
        <BookItem book={b} key={b.id} />
      ))}
    </div>
  );
}