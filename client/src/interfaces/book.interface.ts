export interface Book {
  id?: number; // id là tùy chọn khi thêm sách mới
  title: string;
  author: string;
  year: number | null;
  category: string;
}

export interface initialStateTypes {
  status: "idle" | "pending" | "error";
  data: Book[];
  error: string | null | undefined;
  book: Book | null;
  filteredData: Book[];
  searchTerm: string;
  categoryFilter: string;
  sortBy: string;
}