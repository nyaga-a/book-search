import type { Work } from "../types"
import { getDescriptionText } from "../description"

type Props = {
    work: Work | undefined;
    isLoading: boolean;
    isPaused: boolean;
    error: Error | null;
    authors: string[] | undefined;
    isAuthorsLoading: boolean;
    authorsError: Error | null;
}

type AuthorNamesProps = {
    authors: string[] | undefined;
    isLoading: boolean;
    error: Error | null;
}

function AuthorNames ({authors, isLoading, error}: AuthorNamesProps) {
    if(isLoading) return <p>著者名を読み込み中...</p>;
    if(!authors) {
        if(error) return <p role="alert">著者名を取得できませんでした</p>;
        return null;
    }
    if(authors.length === 0) return <p>著者不明</p>;
    return <p>{authors.join(", ")}</p>;
}

export function WorkDetail({ 
    work, 
    isLoading, 
    isPaused, 
    error, 
    authors,
    isAuthorsLoading,
    authorsError
}: Props) {
    // 読み込み中
    if(isLoading) return <p>読み込み中...</p>;
    // workがない時（エラー、オフライン）
    if(!work) {
        if(error) return <p role="alert">本の情報を取得できませんでした。通信状況を確認して、もう一度お試しください。</p>;
        if(isPaused) return <p role="alert">オフラインです。接続が戻ったら自動で検索します。</p>;
        return null;
    }
    // workを表示
    return <>
        {isPaused && <p role="alert">オフラインです。前回の結果を表示しています。</p>}
        <article className="work-detail">
            <h2 className="work-title">{work.title}</h2>
            <div className="work-authors">
                <AuthorNames authors={authors} isLoading={isAuthorsLoading} error={authorsError} />
            </div>
            {work.covers?.[0] !== undefined ? (
                <img className="work-cover" src={`https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`} alt="" />
            ) : (
                <div className="work-cover work-cover-none">表紙なし</div>
            )}
            <p className="work-description">{getDescriptionText(work.description)}</p>
            {work.subjects && work.subjects.length > 0 && (
                <ul className="work-subjects">
                    {work.subjects.slice(0, 10).map((s) => (
                        <li key={s}>{s}</li>
                    ))}
                </ul>
                )}
        </article>
    </>;
}