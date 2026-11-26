import type { SearchResponse, Work } from "./types";
import { parseSearchResponse, parseWork } from "./validate";

const FIELDS = "key,title,author_name,cover_i,ebook_access,language";

export async function searchBooks(query: string): Promise<SearchResponse> {
    const url =
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}` +
        `&limit=20&fields=${FIELDS}`;
    // 1. fetch して await
    const res = await fetch(url);
    // 2. res.ok を確認し、false ならエラーにする
    if(!res.ok){
        throw new Error(`検索に失敗しました(${res.status})`);
    }
    // 3. JSONを取り出して返す
    const data: unknown = await res.json();
    return parseSearchResponse(data);
}

export async function getWork(workId: string): Promise<Work> {
    const url =
        `https://openlibrary.org/works/${encodeURIComponent(workId)}.json`;
    // fetchしてawait
    const res = await fetch(url);
    // res.okを確認し、falseならエラーとする
    if(!res.ok){
        throw new Error(`詳細情報の取得に失敗しました(${res.status})`);
    }
    // JSONを取り出して返す
    const data: unknown = await res.json();
    return parseWork(data);
}