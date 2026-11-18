import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SearchForm } from "./components/SearchForm"
import { searchBooks } from "./api";
import { SearchResult } from "./components/SearchResult";

function App() {
  const [query, setQuery] = useState("");

  const { data, isLoading, isPaused, error } = useQuery({
    queryKey: ["search", query],
    queryFn: () =>  searchBooks(query),
    enabled: query !== "",
    staleTime: 5 * 60 * 1000, // 5分間は新しいとみなし、取り直さない
  });

  const handleSearch = (query: string) => {
    setQuery(query);
  };

  return (
    <>
      <h1>本の検索</h1>
      <SearchForm onSearch={handleSearch} />
      <SearchResult 
        isLoading={isLoading}
        isPaused={isPaused}
        error={error}
        result={data}
      />
    </>
  )
}

export default App
