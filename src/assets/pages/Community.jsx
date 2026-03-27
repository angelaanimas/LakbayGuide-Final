import "./Community.css";
import { useState, useEffect, useRef } from "react";
import Footer from "./home/Footer.jsx";
import { useNavigate, useLocation } from "react-router-dom";

import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  getDoc,
  increment
} from "firebase/firestore";
import { db } from "../../firebase.js";

export default function Community() {
  const user = localStorage.getItem("user");
  const uid = localStorage.getItem("uid");

  const [filter, setFilter] = useState("new"); // new | old | top
  const [filterRoute, setFilterRoute] = useState("all");
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [route, setRoute] = useState("");
  const [menuOpen, setMenuOpen] = useState(null);
  const [commentsHidden, setCommentsHidden] = useState({});
  const [toast, setToast] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editText, setEditText] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const routeFromURL = queryParams.get("route") || "";

  const ROUTES = [
    "mall-of-asia",
    "intramuros",
    "rizal-park",
    "bgc",
    "binondo",
    "national-museum",
    "sm-north"
  ];

  useEffect(() => {
    if (routeFromURL) setRoute(routeFromURL);
  }, [routeFromURL]);

 useEffect(() => {
  const unsubPosts = onSnapshot(collection(db, "posts"), snap => {
    let postData = snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter(p => !p.deleted);

    // ✅ FILTER BY DESTINATION
    if (filterRoute !== "all") {
      postData = postData.filter(p => p.route === filterRoute);
    }

    // ✅ SORTING
    if (filter === "top") {
      postData.sort((a, b) => b.votes - a.votes);
    } else if (filter === "old") {
      postData.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      postData.sort((a, b) => b.createdAt - a.createdAt);
    }

    setPosts(postData);
  });

  // ✅ CORRECT COLLECTION FOR COMMENTS
  const unsubComments = onSnapshot(collection(db, "comments"), snap => {
    let commentData = snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter(c => !c.deleted);

    setComments(commentData);
  });

  return () => {
    unsubPosts();
    unsubComments();
  };
}, [filter, filterRoute]);

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const getVoteValue = v => (v === "up" ? 1 : v === "down" ? -1 : 0);

  // ✅ FIXED VOTE LOGIC (toggle + highlight)
  const votePost = async (post, type) => {
    const ref = doc(db, "posts", post.id);
    const snap = await getDoc(ref);
    const data = snap.data();

    const prev = data.voters?.[uid] || null;
    const newVote = prev === type ? null : type;

    await updateDoc(ref, {
      votes: increment(getVoteValue(newVote) - getVoteValue(prev)),
      [`voters.${uid}`]: newVote
    });

    showToast(newVote ? "Vote updated" : "Vote removed");
  };

  const voteComment = async (c, type) => {
    const ref = doc(db, "comments", c.id);
    const snap = await getDoc(ref);
    const data = snap.data();

    const prev = data.voters?.[uid] || null;
    const newVote = prev === type ? null : type;

    await updateDoc(ref, {
      votes: increment(getVoteValue(newVote) - getVoteValue(prev)),
      [`voters.${uid}`]: newVote
    });

    showToast(newVote ? "Vote updated" : "Vote removed");
  };

  const addPost = async () => {
    if (!newPost.trim() || !route) return;

    const currentRoute = route; // preserve selected route
    
    await addDoc(collection(db, "posts"), {
      user,
      uid,
      route,
      content: newPost.trim(),
      votes: 0,
      voters: {},
      createdAt: Date.now(),
      deleted: false
    });

    setNewPost("");
    setRoute ("currentRoute");

    window.scrollTo({top:0, behavior: "smooth"});
    showToast("Post created!");
  };

  const deletePost = async post => {
    await updateDoc(doc(db, "posts", post.id), { deleted: true });
  };

  const deleteComment = async c => {
    await updateDoc(doc(db, "comments", c.id), { deleted: true });
  };

const editPost = async (post) => {
  if (post.deleted) return;

  setEditingPostId(post.id);
  setEditText(post.content);
};

const editComment = async (c) => {
  if (c.deleted) return;

  setEditingCommentId(c.id);
  setEditText(c.content);
};

const saveCommentEdit = async (commentId) => {
  if (!editText.trim()) return;

  await updateDoc(doc(db, "comments", commentId), {
    content: editText.trim(),
    edited: true
  });

  setEditingCommentId(null);
  setEditText("");
  showToast("Comment updated");
};

  const addComment = async (postId, text) => {
    if (!text.trim()) return;

    await addDoc(collection(db, "comments"), {
      postId,
      user,
      uid,
      content: text.trim(),
      votes: 0,
      voters: {},
      createdAt: Date.now(),
      deleted: false
    });

    showToast("Comment added");
  };

  const commentsByPost = {};
  comments.forEach(c => {
    if (!commentsByPost[c.postId]) commentsByPost[c.postId] = [];
    commentsByPost[c.postId].push(c);
  });

  const savePostEdit = async (postId) => {
  if (!editText.trim()) return;

  await updateDoc(doc(db, "posts", postId), {
    content: editText.trim(),
    edited: true
  });

  setEditingPostId(null);
  setEditText("");
  showToast("Post updated");
};

  // ✅ TOP TIPS
  const topTips = [...posts]
    .filter(p => !p.deleted)
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  return (
    <div className="page community-page">

      <div className="community-layout">

        {/* LEFT SIDE */}
<div className="top-tips">
  <h3>⭐ Featured</h3>

  <div className="featured-section">
    <h4>Posts</h4>
    {topTips.map(p => (
      <div key={p.id} className="top-tip-item">
        <p>"{p.content}"</p>
        <small>{p.user} • 👍 {p.votes}</small>
      </div>
    ))}

    <h4>Comments</h4>
    {comments
      .filter(c => !c.deleted)
      .sort((a,b)=>b.votes-a.votes)
      .slice(0,3)
      .map(c => (
        <div key={c.id} className="top-tip-item">
          <p>"{c.content}"</p>
          <small>{c.user} • 👍 {c.votes}</small>
        </div>
      ))}
  </div>
</div>

        {/* RIGHT SIDE */}
        <div className="community-container">

          <h1 className="center">Community Tips</h1>

          {/* FILTER */}
<div className="community-filters">

  <select
    className="select-dropdown"
    value={filterRoute}
    onChange={(e) => setFilterRoute(e.target.value)}
  >
    <option value="all">All Destinations</option>
    {ROUTES.map(r => (
      <option key={r} value={r}>{r}</option>
    ))}
  </select>

  <button
    className={filter === "new" ? "active" : ""}
    onClick={() => setFilter("new")}
  >
    Newest
  </button>

  <button
    className={filter === "old" ? "active" : ""}
    onClick={() => setFilter("old")}
  >
    Oldest
  </button>

  <button
    className={filter === "top" ? "active" : ""}
    onClick={() => setFilter("top")}
  >
    Top
  </button>

</div>

          {/* CREATE */}
          <div className="create-post">
            <select className = "select-dropdown" value={route} onChange={e=>setRoute(e.target.value)}>
              <option value="">Select Route</option>
              {ROUTES.map(r => <option key={r}>{r}</option>)}
            </select>

            <textarea
              placeholder="Share commute tips..."
              className="create-textarea"
              value={newPost}
              onChange={e=>setNewPost(e.target.value)}
            />

            <button onClick={addPost}>Post</button>
          </div>

          {/* POSTS */}
          {posts.map(post => {
            const userVote = post.voters?.[uid];

            return (
              <div key={post.id} className="post-card">

                <div className="vote-row">

                  <div className="vote-box">
<button
  className={post.voters?.[uid] === "up" ? "active-vote" : ""}
  onClick={()=>votePost(post,"up")}
>
  ⬆️
</button>

                    <span>{post.votes}</span>

<button
  className={post.voters?.[uid] === "down" ? "active-vote" : ""}
  onClick={()=>votePost(post,"down")}
>
  ⬇️
</button>

                  </div>

                  <div className="post-content">

<div className="post-top">

  <div className="post-meta">
    <strong>{post.user}</strong>

    <span className="route-tag">
      {post.route}
    </span>

    <small>
      {new Date(post.createdAt).toLocaleString()}
      {post.edited && " • edited"}
    </small>
  </div>

  {/* ✅ FORCE RIGHT SIDE */}
  <div className="post-actions">
    {post.uid === uid && !post.deleted && (
      <div className="menu">
        <button
          onClick={() =>
            setMenuOpen(menuOpen === post.id ? null : post.id)
          }
        >
          ⋯
        </button>

        {menuOpen === post.id && (
          <div className="dropdown">
            <button onClick={() => editPost(post)}>Edit</button>
            <button onClick={() => deletePost(post)}>Delete</button>
          </div>
        )}
      </div>
    )}
  </div>

</div>


{post.deleted ? (
  <p className="deleted">[post is deleted]</p>
) : editingPostId === post.id ? (
  <div className="edit-box">
    <textarea
      value={editText}
      onChange={(e) => setEditText(e.target.value)}
    />
    <button onClick={() => savePostEdit(post.id)}>Save</button>
    <button onClick={() => setEditingPostId(null)}>Cancel</button>
  </div>
) : (
  <p>{post.content}</p>
)}

                    {commentsByPost[post.id]?.length > 0 && (
                      <button
                        className="comments-toggle-btn"
                        onClick={() =>
                          setCommentsHidden(prev => ({
                            ...prev,
                            [post.id]: !prev[post.id]
                          }))
                        }
                      >
                        {commentsHidden[post.id] ? "Show Comments" : "Hide Comments"}
                      </button>
                    )}

                    {!commentsHidden[post.id] && (
                      <div className="comments">

                        {(commentsByPost[post.id] || []).map(c => {
                          const userVote = c.voters?.[uid];

                          return (
                            <div key={c.id} className="comment">
<div className="vote-box">
  <button
    className={c.voters?.[uid] === "up" ? "active-vote" : ""}
    onClick={() => voteComment(c, "up")}
  >
    ⬆️
  </button>

  <span>{c.votes}</span>

  <button
    className={c.voters?.[uid] === "down" ? "active-vote" : ""}
    onClick={() => voteComment(c, "down")}
  >
    ⬇️
  </button>
</div>

                              <div className="comment-body">

<div className="comment-top">
  <strong>{c.user}</strong>

  <small>
    {new Date(c.createdAt).toLocaleString()}
    {c.edited && " • edited"}
  </small>

{!c.deleted && c.uid===uid && (
  <div className="menu" onClick={e=>e.stopPropagation()}>
    <button onClick={()=>setMenuOpen(menuOpen===c.id?null: c.id)}>⋯</button>

    {menuOpen===c.id && (
      <div className="dropdown">
        <button onClick={()=>editComment(c)}>Edit</button>
        <button onClick={()=>deleteComment(c)}>Delete</button>
      </div>
    )}
  </div>
)}

</div>


{c.deleted ? (
  <p className="deleted">[comment is deleted]</p>
) : editingCommentId === c.id ? (
  <div className="edit-box">
    <input
      value={editText}
      onChange={(e) => setEditText(e.target.value)}
    />
    <button onClick={() => saveCommentEdit(c.id)}>Save</button>
    <button onClick={() => setEditingCommentId(null)}>Cancel</button>
  </div>
) : (
  <p>{c.content}</p>
)}

                              </div>
                            </div>
                          );
                        })}

                        <AddComment postId={post.id} addComment={addComment} />

                      </div>
                    )}

                  </div>
                </div>
              </div>
            );
          })}

          {posts.length === 0 && (
            <div className="no-posts">
              <h3>No tips yet for this destination</h3>
              <p>Be the first to share your commute experience 🚀</p>
            </div>
          )}

        </div>
      </div>

      <Footer />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function AddComment({ postId, addComment }) {
  const [text, setText] = useState("");

  return (
    <div className="add-comment">
      <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="Write a comment..."
      />
      <button onClick={()=>{
        if (!text.trim()) return;
        addComment(postId, text);
        setText("");
      }}>
        Reply
      </button>
    </div>
  );
}