import { Link, useParams, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getWork, getWorkAuthors } from "../api.ts";
import { WorkDetail } from "../components/WorkDetail.tsx";

export function BookDetailPage() {
    const { workId } = useParams();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");

    const { data, isLoading, isPaused, error } = useQuery({
      queryKey: ["work", workId],
      queryFn: () =>  {
        if(!workId) throw new Error("作品の番号がありません"); 
        return getWork(workId);
      },
      enabled: workId !== undefined,
      staleTime: 5 * 60 * 1000, // 5分間は新しいとみなし、取り直さない
    });

    const { 
      data: authors,
      isLoading: isAuthorsLoading,
      error: authorsError,
    } = useQuery({
      queryKey: ["workAuthors", workId],
      queryFn: () => {
        if(!workId) throw new Error("作品の番号がありません");
        return getWorkAuthors(workId);
      },
      enabled: workId !== undefined,
      staleTime: 5 * 60 * 1000,
    });

    return (
        <>
          {query ? (
            <Link to={`/?q=${encodeURIComponent(query)}`}>「{query}」の検索結果に戻る</Link>
            ) : (
            <Link to="/">新しく検索する</Link>
          )}
          <WorkDetail 
            work={data}
            isLoading={isLoading}
            isPaused={isPaused}
            error={error}
            authors={authors}
            isAuthorsLoading={isAuthorsLoading}
            authorsError={authorsError}
          />
        </>
    )
}