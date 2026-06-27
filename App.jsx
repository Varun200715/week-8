import { Routes, Route, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import blogPosts from "./blogData";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";

function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts"
      );
      return response.data;
    },
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading posts.</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Week 8 Blog App</h1>

      <Link to="/create">
        <button>Create New Post</button>
      </Link>

      <br />
      <br />

      {data.slice(0, 20).map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <Link to={`/post/${post.id}`}>
            <h3>{blogPosts[post.id - 1]?.title}</h3>

<p>{blogPosts[post.id - 1]?.body}</p>
          </Link>

          
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <>
      <nav
        style={{
          background: "#333",
          padding: "15px",
          display: "flex",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/create"
          style={{ color: "white", textDecoration: "none" }}
        >
          Create Post
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/create" element={<CreatePost />} />
      </Routes>
    </>
  );
}