import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../lib/utils";

type Blog = {
  id: string;
  title: string;
  description: string;
  coverImage: string;
};

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetch("http://localhost:3001/blogs")
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.log("fetch error:", err));
  }, []);
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}> <h2>All Blogs</h2>
        <div style={{ marginBottom: 20 }}>
          <Link to="/create-blog">
            <button style={{ padding: 10, background: "#0ea5e9", color: "#fff" }}>
              + Create Blog
            </button>
          </Link>
        </div>
      </div>


      {blogs.map(blog => {
        const imgSrc = blog.coverImage || "https://www.w3schools.com/w3images/lights.jpg";
        ;
        return (
          <div key={blog.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
            <img src={imgSrc} alt={blog.title} style={{ width: "200px", borderRadius: 8 }} />
            <h3>
              <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
            </h3>
            <p>{blog.description}</p>
          </div>
        );
      })}
    </div>
  );
}
