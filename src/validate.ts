import type { SearchDoc, SearchResponse, Work } from "./types";

// オブジェクトかどうか（nullを除く）
function isObject(v: unknown): v is Record<string, unknown> {
    return typeof v === 'object' && v !== null;
}

// 文字列の配列か
function isStringArray(v: unknown): v is string[] {
    return Array.isArray(v) && v.every((x) => typeof x === "string");
}

// 検索結果の1件
function isSearchDoc(v: unknown): v is SearchDoc {
  // 1. オブジェクトか
  if (!isObject(v)) return false;
  return (
    typeof v.key === 'string' &&
    typeof v.title === 'string' &&
    (v.author_name === undefined || isStringArray(v.author_name)) &&
    (v.language === undefined || isStringArray(v.language)) &&
    (v.cover_i === undefined || typeof v.cover_i === 'number') &&
    (v.ebook_access === undefined || typeof v.ebook_access === 'string')
  );
}

export function parseSearchResponse(v: unknown): SearchResponse {
    // 検索結果全体の確認
    if(!isObject(v) || typeof v.numFound !== 'number' || !Array.isArray(v.docs)) {
        throw new Error("検索結果の形が想定と違います");
    }

    const docs = v.docs.filter(isSearchDoc);
    if(docs.length < v.docs.length) {
        console.warn(`形の違う本を${v.docs.length - docs.length}件除きました`);
    }

    return { numFound: v.numFound, docs };
}

// 数値を確かめる関数
function isNumberArray(v: unknown): v is number[] {
    return Array.isArray(v) && v.every((item) => Number.isFinite(item))
}

// 詳細情報の中身
function isWork(v: unknown): v is Work {
  if (!isObject(v)) return false;
  return (
    typeof v.key === 'string' &&
    typeof v.title === 'string' &&
    (v.description === undefined ||
        typeof v.description === "string" ||
        (isObject(v.description) && typeof v.description.value === "string")) &&
    (v.covers === undefined || isNumberArray(v.covers)) &&
    (v.subjects === undefined || isStringArray(v.subjects))
  );
}

// 詳細情報の確認
export function parseWork(v: unknown): Work {
    if(!isWork(v)) {
        throw new Error("詳細情報の形が想定と違います");
    }
    return v;
}

export function parseWorkAuthors(v: unknown): string[] {
    // 1.全体の形（オブジェクトで、docsが配列か）を確かめる。違えばエラーとする
    if(!(isObject(v) && Array.isArray(v.docs))) {
        throw new Error("著者名の検索結果の形が想定と違います");
    }
    // 2.docsの最初の1件を取り出す
    const first: unknown = v.docs[0];// 空ならundefined、anyをunknownに戻す
    if(!isObject(first) || !isStringArray(first.author_name)) {
        return [];
    }
    return first.author_name;
}
