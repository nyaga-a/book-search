import { useState } from "react";

type Props = {
  initialQuery: string;
  onSearch: (query: string) => void;
};

export function SearchForm({ initialQuery, onSearch }: Props) {
  const [query, setQuery] = useState<string>(initialQuery);
  const [error, setError] = useState<string>("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if(trimmed.length < 3) {
        setError("3文字以上入力してください");
        return;
    }
    onSearch(trimmed);
  }

  return (
    <div className="search-form" >
       <form onSubmit={handleSearch}>
           <input name="query" type="search" aria-label="検索内容" value={query} onChange={(e) => {setQuery(e.target.value); setError("");}} />
           <button type="submit">検索</button>
       </form>
       {error && <p role="alert">{error}</p>}
    </div>
  );
}