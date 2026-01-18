import { Routes, Route } from "react-router-dom";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import CreateBlog from "./components/CreateBlog";

export default function App() {
  return (
  <Routes>
    <Route path="/" element={<BlogList />} />
    <Route path="/blog/:id" element={<BlogDetail />} />
    <Route path="/create-blog" element={<CreateBlog />} />
  </Routes>
  );
}
