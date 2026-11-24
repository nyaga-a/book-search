import { Link } from "react-router";

export function NotFoundPage() {
    return (
        <>
          <p>ページが見つかりません</p>
          <Link to="/">新しく検索する</Link>
        </>
    )
}