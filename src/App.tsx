import { Routes, Route } from "react-router";
import { SearchPage } from "./pages/SearchPage";
import { BookDetailPage } from "./pages/BookDetailPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <h1>本の検索</h1>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/works/:workId" element={<BookDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />{/*それ以外すべて*/}
      </Routes>
    </>
  )
}

export default App
