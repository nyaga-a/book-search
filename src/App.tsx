import { useRef, useState } from "react";
import { SearchForm } from "./components/SearchForm"
import type { SearchResponse } from "./types";
import { searchBooks } from "./api";
import { SearchResult } from "./components/SearchResult";

function App() {
  const [result, setResult] = useState<SearchResponse>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error , setError] = useState<string>("");
  const latestRequestId = useRef(0);
  const handleSearch = async (query: string) => {
    // この検索の番号を決めて、latestRequestId.currentに記録する
    const requestId = latestRequestId.current + 1;
    latestRequestId.current = requestId;

    setIsLoading(true);
    setError("");
    setResult(undefined);
    try {
      // searchBooks を await して、結果を状態に入れる
      const res = await searchBooks(query);
      // 待っている間に、新しい検索が始まっていたら、捨てる
      if (requestId !== latestRequestId.current) return;
      setResult(res);
    } catch (e) {
      // 古い検索の失敗も、画面には出さない
      if(requestId !== latestRequestId.current) return;
      // Consoleにエラーを出し、画面用のメッセージを状態に入れる
      console.error(e);
      setError("検索できませんでした。通信状況を確認して、もう一度お試しください。");
    } finally {
      // 読み込み中を終わらせるのも、一番新しい検索だけ
      if(requestId === latestRequestId.current){
        setIsLoading(false);
      }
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
