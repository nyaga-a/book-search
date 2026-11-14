import { useState } from "react";
import { SearchForm } from "./components/SearchForm"
import type { SearchResponse } from "./types";
import { searchBooks } from "./api";
import { SearchResult } from "./components/SearchResult";

function App() {
  const [result, setResult] = useState<SearchResponse>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error , setError] = useState<string>("");

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError("");
    setResult(undefined);
    try {
      // searchBooks を await して、結果を状態に入れる
      const res = await searchBooks(query);
      setResult(res);
    } catch (e) {
      // Consoleにエラーを出し、画面用のメッセージを状態に入れる
      console.error(e);
      setError("検索できませんでした。通信状況を確認して、もう一度お試しください。");
    } finally {
      // 読み込み中を終わらせる
      setIsLoading(false);
    }
};

  return (
    <>
      <h1>本の検索</h1>
      <SearchForm onSearch={handleSearch} />
      <SearchResult 
        isLoading={isLoading}
        error={error}
        result={result}
      />
    </>
  )
}

export default App
