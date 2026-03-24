import { useState } from "react";

export default function CommentCard({ comment, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(comment.text);

  const saveEdit = () => {
    onEdit(text);
    setEditing(false);
  };

  return (
    <div className="comment-card">

      {editing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <p>{comment.text}</p>
          <small>
            {comment.time} {comment.edited && "(edited)"}
          </small>
        </>
      )}

      <div>
        <button onClick={() => setEditing(!editing)}>Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>

    </div>
  );
}