import { Link } from "react-router";
import type { SearchResponse } from "../types"

type Props = {
    isLoading: boolean;
    isPaused: boolean;
    error: Error | null;
    result: SearchResponse | undefined;
    query: string;
};

export function SearchResult({ isLoading, isPaused, error, result, query }: Props) {
    if (isLoading) return <p>検索中...</p>;
    if(!result) {
        if (error) return <p role="alert">検索できませんでした。通信状況を確認して、もう一度お試しください。</p>;
        if (isPaused) return <p role="alert">オフラインです。接続が戻ったら自動で検索します。</p>;
        return <p>書名や著者名で検索できます（英語の本が中心です）</p>;
    }
    if (result.docs.length === 0) return <p>見つかりませんでした</p>;
    return <>
    {isPaused && <p role="alert">オフラインです。前回の結果を表示しています。</p>}
    <ul className="book-list">
        {result.docs.map((doc) => (
            <li key={doc.key} className="book-card">
                {doc.cover_i !== undefined ? (
                    <img className="book-card-cover" src={`https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`} alt="" />
                ) : (
                    <div className="book-card-cover cover-none">表紙なし</div>
                )}
                <div className="book-card-body">
                    <Link  className="book-card-title" to={`${doc.key}?q=${encodeURIComponent(query)}`}>{doc.title}</Link>
                    <p  className="book-card-authors">{doc.author_name?.join(", ") || "著者不明"}</p>
                </div>
            </li>
        ))}
    </ul></>;
}