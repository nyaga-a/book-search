// 説明文の形
export type Description = string | { type: string; value: string; };

// 検索結果の1件（search.jsonのdocsの1つ）
export type SearchDoc = {
    key: string;
    title: string;
    author_name?: string[];
    language?: string[];
    cover_i?: number;// 表紙がない本があった
    ebook_access?: string;// 読める本の絞り込みに使う
};

// 検索結果全体（search.jsonの一番上の階層）
export type SearchResponse = {
    numFound: number; // 全体の件数
    docs: SearchDoc[];
};

// 作品の詳細（works/OL...W.json）
export type Work = {
    key: string;
    title: string;
    description?: Description;// 作品によってはdescriptionがないものがあった
    covers?: number[]; // 検索結果のcover_iと違い、配列
    subjects?: string[];
};