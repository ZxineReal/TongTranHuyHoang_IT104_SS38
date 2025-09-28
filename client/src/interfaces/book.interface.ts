export interface Book {
  id: number | null;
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
}