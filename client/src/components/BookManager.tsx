import React from "react";
import { Book } from "lucide-react";
import BookInput from "./BookInput";
import BookFilter from "./BookFilter";
import BookList from "./BookList";

export default function BookManager() {
  return (
    <div className="bg-gray-200 w-screen h-screen flex items-center justify-center gap-3">
      <div className="flex flex-col gap-3 min-w-[700px]">
        <h1 className="text-xl font-bold flex gap-1 items-center"><Book />Book Manager</h1>
        <BookInput />
        <BookFilter />
        <BookList />
      </div>
    </div>
  );
}