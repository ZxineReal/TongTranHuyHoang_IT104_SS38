import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addBook, getAllBooks, deleteBook, updateBook } from "../../apis/book.api";
import type { initialStateTypes } from "../../interfaces/book.interface";

const initialState: initialStateTypes = {
  status: "idle",
  data: [],
  error: null,
  book: null,
  filteredData: [],
  searchTerm: "",
  categoryFilter: "",
  sortBy: "title-asc",
};

const bookSlice = createSlice({
  name: "book",
  initialState,
  reducers: {
    filterBooks: (state, action: PayloadAction<{ searchTerm: string; categoryFilter: string; sortBy: string }>) => {
      const { searchTerm, categoryFilter, sortBy } = action.payload;
      state.searchTerm = searchTerm;
      state.categoryFilter = categoryFilter;
      state.sortBy = sortBy;
      let filtered = [...state.data];

      if (searchTerm) {
        filtered = filtered.filter((book) =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      if (categoryFilter) {
        filtered = filtered.filter((book) => book.category === categoryFilter);
      }

      filtered.sort((a, b) => {
        switch (sortBy) {
          case "title-asc":
            return a.title.localeCompare(b.title);
          case "title-desc":
            return b.title.localeCompare(a.title);
          case "author-asc":
            return a.author.localeCompare(b.author);
          case "author-desc":
            return b.author.localeCompare(a.author);
          case "year-asc":
            return (a.year || 0) - (b.year || 0);
          case "year-desc":
            return (b.year || 0) - (a.year || 0);
          default:
            return 0;
        }
      });

      state.filteredData = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllBooks.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllBooks.fulfilled, (state, action) => {
        state.status = "idle";
        state.data = action.payload;
        state.filteredData = action.payload;
      })
      .addCase(getAllBooks.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.data.push(action.payload);
        state.filteredData.push(action.payload);
      })
      .addCase(addBook.rejected, (state, action) => {
        state.error = action.error.message || "Không thể thêm mới sách";
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.data = state.data.filter((book) => book.id !== action.payload);
        state.filteredData = state.filteredData.filter((book) => book.id !== action.payload);
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        const dataIndex = state.data.findIndex((book) => book.id === action.payload.id);
        if (dataIndex !== -1) {
          state.data[dataIndex] = action.payload;
        }
        let filtered = [...state.data];
        if (state.searchTerm) {
          filtered = filtered.filter((book) =>
            book.title.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(state.searchTerm.toLowerCase())
          );
        }
        if (state.categoryFilter) {
          filtered = filtered.filter((book) => book.category === state.categoryFilter);
        }
        filtered.sort((a, b) => {
          switch (state.sortBy) {
            case "title-asc":
              return a.title.localeCompare(b.title);
            case "title-desc":
              return b.title.localeCompare(a.title);
            case "author-asc":
              return a.author.localeCompare(b.author);
            case "author-desc":
              return b.author.localeCompare(a.author);
            case "year-asc":
              return (a.year || 0) - (b.year || 0);
            case "year-desc":
              return (b.year || 0) - (a.year || 0);
            default:
              return 0;
          }
        });
        state.filteredData = filtered;
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.error = action.error.message || "Không thể cập nhật sách";
      });
  },
});

export const { filterBooks } = bookSlice.actions;
export default bookSlice.reducer;