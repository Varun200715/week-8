import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
  FaRegStar,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(post.id)) {
      setFavorite(true);
    }
  }, [post.id]);

  const handleFavorite = () => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorite) {
      const updated = favorites.filter((id) => id !== post.id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setFavorite(false);
    } else {
      favorites.push(post.id);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      setFavorite(true);
    }
  };
const queryClient = useQueryClient();

const deleteMutation = useMutation({
  mutationFn: (id) =>
    axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`),

  onSuccess: () => {
    alert("Post deleted successfully!");

    queryClient.invalidateQueries({
      queryKey: ["posts"],
    });
  },
});
const handleDelete = () => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this post?"
  );

  if (confirmDelete) {
    deleteMutation.mutate(post.id);
  }
};
  return (
    <div className="card shadow mb-4">

      <img
        src={`https://picsum.photos/600/300?random=${post.id}`}
        className="card-img-top"
        alt={post.title}
      />

      <div className="card-body">

        <h4 className="card-title">{post.title}</h4>

        <p className="card-text">
          {post.body.substring(0, 100)}...
        </p>

        <Link
          to={`/post/${post.id}`}
          className="btn btn-primary me-2"
        >
          Read More
        </Link>

        <button
          className="btn btn-outline-danger me-2"
          onClick={() => setLiked(!liked)}
        >
          {liked ? <FaHeart /> : <FaRegHeart />}
        </button>

        <button
          className="btn btn-outline-warning me-2"
          onClick={handleFavorite}
        >
          {favorite ? <FaStar /> : <FaRegStar />}
        </button>

        <button className="btn btn-outline-success me-2">
          <FaEdit />
        </button>

        <button className="btn btn-outline-dark">
          <FaTrash />
        </button>
        <button
  className="btn btn-outline-danger"
  onClick={handleDelete}
>
  <FaTrash /> Delete
</button>

      </div>
    </div>
  );
}

export default PostCard;