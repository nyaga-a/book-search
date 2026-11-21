import { useQuery } from "@tanstack/react-query";
import { SearchForm } from "./components/SearchForm"
import { searchBooks } from "./api";
import { SearchResult } from "./components/SearchResult";
import { useSearchParams } from "react-router";
import { useEffect } from "react";

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const { data, isLoading, isPaused, error } = useQuery({
    queryKey: ["search", query],
    queryFn: () =>  searchBooks(query),
    enabled: query !== "",
    staleTime: 5 * 60 * 1000, // 5分間は新しいとみなし、取り直さない
  });

  const handleSearch = (newQuery: string) => {
    setSearchParams({q: newQuery});
  };

  useEffect(() => {
    document.title = query ? `「${query}」の検索結果 - 本の検索` : "本の検索";
  }, [query]);

  return (
    <>
      <h1>本の検索</h1>
      <SearchForm key={query} initialQuery={query} onSearch={handleSearch} />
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
