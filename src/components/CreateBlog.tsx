import { useState } from "react";
import { API } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    coverImage: "",
    content: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        id: Date.now().toString(),
        date: new Date().toISOString(),
      }),
    });

    alert("Blog Created Successfully!");
    navigate("/");
  };

  return (
    <div style={container}>


      <div style={card}>
        <input name="title" placeholder="Title" onChange={handleChange} style={input} />
        <input name="description" placeholder="Short Description" onChange={handleChange} style={input} />
        <input name="coverImg" placeholder="Cover Image URL" onChange={handleChange} style={input} />

        <textarea name="content" placeholder="Write full content here..." onChange={handleChange} style={textarea} />

        <button onClick={handleSubmit} style={button}>
          Create Blog
        </button>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#0f172a",
};

const card = {
  background: "#020617",
  padding: "30px",
  borderRadius: "12px",
  width: "400px",
  boxShadow: "0 0 15px rgba(14,165,233,0.4)",
  display: "flex",
  flexDirection: "column" as const,
  gap: "12px",
};

const input = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #0ea5e9",
  background: "#0f172a",
  color: "#fff",
};

const textarea = {
  ...input,
  height: "120px",
};

const button = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  background: "#0ea5e9",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};
