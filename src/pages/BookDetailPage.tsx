import { Link, useParams, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getWork, getWorkAuthors } from "../api.ts";

export function BookDetailPage() {
    const { workId } = useParams();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");

    const { data } = useQuery({// TODO あとで、{ data, isLoading, isPaused, error } に書き換える
      queryKey: ["work", workId],
      queryFn: () =>  {
        if(!workId) throw new Error("作品の番号がありません"); 
        return getWork(workId);
      },
      enabled: workId !== undefined,
      staleTime: 5 * 60 * 1000, // 5分間は新しいとみなし、取り直さない
    });

    const { data: authors } = useQuery({
      queryKey: ["workAuthors", workId],
      queryFn: () => {
        if(!workId) throw new Error("作品の番号がありません");
        return getWorkAuthors(workId);
      },
      enabled: workId !== undefined,
      staleTime: 5 * 60 * 1000,
    });

    console.log("データ：" , data);// ※確かめ用
    console.log("著者：" , authors);// ※確かめ用

    return (
        <>
          <p>作品の番号：{workId}</p>
          {query ? (
            <Link to={`/?q=${encodeURIComponent(query)}`}>「{query}」の検索結果に戻る</Link>
            ) : (
            <Link to="/">新しく検索する</Link>
          )}
        </>
    )
}