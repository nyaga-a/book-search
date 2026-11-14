import type { SearchResponse } from "../types"

type Props = {
    isLoading: boolean;
    error: string;
    result: SearchResponse | undefined;
};

export function SearchResult({ isLoading, error, result }: Props) {
    if (isLoading) return <p>検索中...</p>;
    if (error) return <p role="alert">{error}</p>;
    if (!result) return <p>書名や著者名で検索できます（英語の本が中心です）</p>;
    if (result.docs.length === 0) return <p>見つかりませんでした</p>;
    return <ul>
        {result.docs.map((doc) => (
            <li key={doc.key}>
                {doc.cover_i !== undefined && (
                    <img src={`https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`} alt="" />
                )}
                <span>{doc.title}</span>
                <span>{doc.author_name?.join(", ") || "著者不明"}</span>
            </li>
        ))}
    </ul>;
}