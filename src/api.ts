import type { SearchResponse, Work } from "./types";
import { parseSearchResponse, parseWork, parseWorkAuthors } from "./validate";

const FIELDS = "key,title,author_name,cover_i,ebook_access,language";
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export async function searchBooks(query: string): Promise<SearchResponse> {
    if(USE_MOCK) {
        await new Promise((resolve) => setTimeout(resolve, 500));// 通信っぽく少し待つ
        const { default: data } = await import("./mocks/search.json");
        return parseSearchResponse(data);
    }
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
    if(USE_MOCK) {
        await new Promise((resolve) => setTimeout(resolve, 500));// 通信っぽく少し待つ
        const { default: data } = await import("./mocks/work.json");
        return parseWork(data);
    }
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

export async function getWorkAuthors(workId: string): Promise<string[]> {
    // USE_MOCKのときはwork-authors.json
    if(USE_MOCK) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const { default: data } = await import("./mocks/work-authors.json");
        return parseWorkAuthors(data);
    }
    // そうでなければ、search.json?=q=key:works/...をfetch
    const url = 
        `https://openlibrary.org/search.json?q=key:/works/${encodeURIComponent(workId)}&fields=author_name`;
    const res = await fetch(url);
    if(!res.ok) {
        throw new Error(`著者情報の取得に失敗しました（${res.status})`);
    }
    // 流れはsearchBooks、getWorkと同じ
    const data: unknown = await res.json();
    return parseWorkAuthors(data);
}