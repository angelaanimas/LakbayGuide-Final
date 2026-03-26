import "./Profile.css";
import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";
import { db } from "../../../firebase";

export default function Profile() {

  const uid = localStorage.getItem("uid");
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [menuOpen, setMenuOpen] = useState(null);

  useEffect(() => {
    const unsubPosts = onSnapshot(collection(db, "posts"), snap => {
      setPosts(snap.docs.map(d => ({ id: d.id, ...d.data() }))
        .filter(p => p.uid === uid));
    });

    const unsubComments = onSnapshot(collection(db, "comments"), snap => {
      setComments(snap.docs.map(d => ({ id: d.id, ...d.data() }))
        .filter(c => c.uid === uid));
    });

    return () => {
      unsubPosts();
      unsubComments();
    };
  }, []);

  return (
    <div className="page container">

      <h1>My Activity</h1>

      <h2>Posts</h2>
      {posts.map(p => (
        <div key={p.id} className="post-card">

          <div className="post-top">
            <strong>{p.user}</strong>

            <div className="menu">
              <button onClick={() => setMenuOpen(p.id)}>⋯</button>

              {menuOpen === p.id && (
                <div className="dropdown">
                  <button onClick={async () => {
                    const text = prompt("Edit:");
                    if (!text) return;
                    await updateDoc(doc(db, "posts", p.id), {
                      content: text,
                      edited: true
                    });
                  }}>Edit</button>

                  <button onClick={async () => {
                    await updateDoc(doc(db, "posts", p.id), {
                      deleted: true
                    });
                  }}>Delete</button>
                </div>
              )}
            </div>
          </div>

          <p>{p.deleted ? "[deleted]" : p.content}</p>

        </div>
      ))}

      <h2>Comments</h2>
      {comments.map(c => (
        <div key={c.id} className="comment">

          <div className="comment-top">
            <strong>{c.user}</strong>

            <div className="menu">
              <button onClick={() => setMenuOpen(c.id)}>⋯</button>

              {menuOpen === c.id && (
                <div className="dropdown">
                  <button onClick={async () => {
                    const text = prompt("Edit:");
                    if (!text) return;
                    await updateDoc(doc(db, "comments", c.id), {
                      content: text,
                      edited: true
                    });
                  }}>Edit</button>

                  <button onClick={async () => {
                    await updateDoc(doc(db, "comments", c.id), {
                      deleted: true
                    });
                  }}>Delete</button>
                </div>
              )}
            </div>
          </div>

          <p>{c.deleted ? "[deleted]" : c.content}</p>

        </div>
      ))}

    </div>
  );
}