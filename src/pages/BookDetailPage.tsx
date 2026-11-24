import { Link, useParams, useSearchParams } from "react-router";

export function BookDetailPage() {
    const { workId } = useParams();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");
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