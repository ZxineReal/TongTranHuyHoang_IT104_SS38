import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../utils/axiosInstance";
import type { Book } from "../interfaces/book.interface";

export const getAllBooks = createAsyncThunk(
  "books/getAllBooks",
  async () => {
    const res = await axiosInstance.get("books");
    return res.data;
  }
);

export const addBook = createAsyncThunk(
  "books/addBook",
  async (book: Book) => {
    const res = await axiosInstance.post("/books", book);
    return res.data;
  }
);

export const deleteBook = createAsyncThunk(
  "books/deleteBook",
  async (id: number) => {
    await axiosInstance.delete(`books/${id}`);
    return id;
  }
);

export const updateBook = createAsyncThunk(
  "books/updateBook",
  async (book: Book) => {
    const res = await axiosInstance.put(`books/${book.id}`, book);
    return res.data;
  }
);