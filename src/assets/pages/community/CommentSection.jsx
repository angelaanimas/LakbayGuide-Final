import { useState } from "react";
import CommentCard from "./CommentCard";

export default function CommentSection() {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");

  const addComment = () => {
    const newComment = {
      text: input,
      time: new Date().toLocaleString(),
      edited: false
    };

    setComments([...comments, newComment]);
    setInput("");
  };

  const deleteComment = (index) => {
    setComments(comments.filter((_, i) => i !== index));
  };

  const editComment = (index, newText) => {
    const updated = [...comments];
    updated[index].text = newText;
    updated[index].edited = true;
    setComments(updated);
  };

  return (
    <div>

      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addComment}>Post</button>

      {comments.map((c, i) => (
        <CommentCard
          key={i}
          comment={c}
          onDelete={() => deleteComment(i)}
          onEdit={(text) => editComment(i, text)}
        />
      ))}

    </div>
  );
}