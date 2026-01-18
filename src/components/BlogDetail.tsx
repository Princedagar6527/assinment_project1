import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Blog = {
  id: string;
  title: string;
  description: string;
  content: string;
  coverImage: string;
};

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch((err) => console.log("Fetch error:", err));
  }, [id]);

  if (!blog) return <p style={{ textAlign: "center", marginTop: 50 }}>Loading...</p>;


  const imageSrc =
    blog.coverImage && blog.coverImage.trim() !== ""
      ? blog.coverImage
      : "https://dummyimage.com/600x300/cccccc/555555&text=No+Image";

  return (
    <div style={container}>
      <Link to="/" style={backButton}>
        ← Back to Blogs
      </Link>

      <img src={imageSrc} alt={blog.title} style={imageStyle} />

      <h1 style={titleStyle}>{blog.title}</h1>
      <p style={descriptionStyle}>{blog.description}</p>
      <p style={contentStyle}>{blog.content}</p>
    </div>
  );
}


const container = {
  maxWidth: "800px",
  margin: "40px auto",
  padding: "0 20px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const backButton = {
  display: "inline-block",
  marginBottom: "20px",
  textDecoration: "none",
  color: "#0ea5e9",
  fontWeight: "bold",
};

const imageStyle = {
  width: "100%",
  maxHeight: "400px",
  objectFit: "cover" as const,
  borderRadius: "12px",
  marginBottom: "20px",
};

const titleStyle = {
  fontSize: "2rem",
  marginBottom: "10px",
};

const descriptionStyle = {
  fontStyle: "italic",
  color: "#555",
  marginBottom: "20px",
};

const contentStyle = {
  lineHeight: 1.7,
  fontSize: "1rem",
};
