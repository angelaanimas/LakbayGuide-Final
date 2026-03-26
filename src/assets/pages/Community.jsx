import "./Community.css";
import { useState, useEffect, useRef } from "react";
import Footer from "./home/Footer.jsx";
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
  const user = localStorage.getItem("user"); // username only
  const uid = localStorage.getItem("uid");

  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [route, setRoute] = useState("");
  const [menuOpen, setMenuOpen] = useState(null);
  const [filter, setFilter] = useState("new");
  const [filterRoute, setFilterRoute] = useState("all");
  const votingRef = useRef({});
  const [voting, setVoting] = useState({});
  const [toast, setToast] = useState("");

  const ROUTES = ["MOA", "BGC", "Cubao", "Intramuros", "Rizal Park"];

  useEffect(() => {
    const unsubPosts = onSnapshot(collection(db, "posts"), snap => {
      let postData = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(p => !p.deleted);
      if (filterRoute !== "all") {
        postData = postData.filter(p => p.route === filterRoute);
      }
      if (filter === "top") postData.sort((a,b) => b.votes - a.votes);
      else postData.sort((a,b) => b.createdAt - a.createdAt);
      setPosts(postData);
    });

    const unsubComments = onSnapshot(collection(db, "comments"), snap => {
      // Only load comments with no parentId (top-level replies)
      setComments(snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(c => !c.deleted && !c.parentId));
    });

    return () => { unsubPosts(); unsubComments(); };
  }, [filter, filterRoute]);

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const getVoteValue = v => (v === "up" ? 1 : v === "down" ? -1 : 0);

  const addPost = async () => {
    if (!newPost.trim() || !route) return;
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
    setRoute("");
    showToast("Post created!");
  };

  const votePost = async (post, type) => {
    if (votingRef.current[post.id]) return;
    votingRef.current[post.id] = true;
    setVoting(prev => ({ ...prev, [post.id]: true }));

    const ref = doc(db, "posts", post.id);
    try {
      const snap = await getDoc(ref);
      const data = snap.data();
      const prev = data.voters?.[uid] || null;
      if (prev === type) {
        const delta = -getVoteValue(type);
        await updateDoc(ref, { votes: increment(delta), [`voters.${uid}`]: null });
        showToast("Vote removed");
      } else {
        const delta = getVoteValue(type) - getVoteValue(prev);
        await updateDoc(ref, { votes: increment(delta), [`voters.${uid}`]: type });
        showToast(prev ? "Vote switched" : "Vote cast");
      }
    } catch(err) { console.error(err); }

    votingRef.current[post.id] = false;
    setVoting(prev => ({ ...prev, [post.id]: false }));
  };

  const voteComment = async (c, type) => {
    if (votingRef.current[c.id]) return;
    votingRef.current[c.id] = true;
    setVoting(prev => ({ ...prev, [c.id]: true }));

    const ref = doc(db, "comments", c.id);
    try {
      const snap = await getDoc(ref);
      const data = snap.data();
      const prev = data.voters?.[uid] || null;
      if (prev === type) {
        const delta = -getVoteValue(type);
        await updateDoc(ref, { votes: increment(delta), [`voters.${uid}`]: null });
        showToast("Vote removed");
      } else {
        const delta = getVoteValue(type) - getVoteValue(prev);
        await updateDoc(ref, { votes: increment(delta), [`voters.${uid}`]: type });
        showToast(prev ? "Vote switched" : "Vote cast");
      }
    } catch(err) { console.error(err); }

    votingRef.current[c.id] = false;
    setVoting(prev => ({ ...prev, [c.id]: false }));
  };

  const deletePost = async post => await updateDoc(doc(db, "posts", post.id), { deleted: true });
  const editPost = async post => { 
    const txt = prompt("Edit post:", post.content);
    if(!txt?.trim()) return;
    await updateDoc(doc(db, "posts", post.id), { content: txt.trim(), edited: true });
  };
  const deleteComment = async c => await updateDoc(doc(db, "comments", c.id), { deleted: true });
  const editComment = async c => { 
    const txt = prompt("Edit comment:", c.content);
    if(!txt?.trim()) return;
    await updateDoc(doc(db, "comments", c.id), { content: txt.trim(), edited: true });
  };

  const addComment = async (postId, text) => {
    if (!text.trim()) return;
    await addDoc(collection(db, "comments"), {
      postId, user, uid, content: text.trim(), parentId: null, votes: 0, voters: {}, createdAt: Date.now(), deleted: false
    });
    showToast("Comment added");
  };

  const [collapsedPosts, setCollapsedPosts] = useState({});
  const togglePostCollapse = postId => setCollapsedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));

  const [commentsHidden, setCommentsHidden] = useState({});

  // For each post, get comments that belong to it:
  const commentsByPost = {};
  comments.forEach(c => {
    if (!commentsByPost[c.postId]) commentsByPost[c.postId] = [];
    commentsByPost[c.postId].push(c);
  });

  return (
    <div className="page community-page">
      <div className="community-container">
        <h1 className="center">Community</h1>

        {/* FILTERS */}
        <div className="community-filters">
          <select className="select-dropdown" value={filterRoute} onChange={e => setFilterRoute(e.target.value)}>
            <option value="all">All Routes</option>
            {ROUTES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>

          <button className={filter==="new"?"active":""} onClick={()=>setFilter("new")}>Newest</button>
          <button className={filter==="top"?"active":""} onClick={()=>setFilter("top")}>Top</button>
        </div>

        {/* CREATE POST */}
        <div className="create-post">
          <select className="select-dropdown" value={route} onChange={e=>setRoute(e.target.value)}>
            <option value="">Select Route</option>
            {ROUTES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <textarea placeholder="Share commute tips..." value={newPost} onChange={e=>setNewPost(e.target.value)} />
          <button onClick={addPost}>Post</button>
        </div>

        {/* POSTS */}
        {posts.length===0 && <p className="no-posts">No posts found.</p>}
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="vote-row">
              <div className="vote-box">
                <button className={post.voters?.[uid]==="up"?"active":""} disabled={voting[post.id]} onClick={()=>votePost(post,"up")}>⬆️</button>
                <span>{post.votes}</span>
                <button className={post.voters?.[uid]==="down"?"active":""} disabled={voting[post.id]} onClick={()=>votePost(post,"down")}>⬇️</button>
              </div>

              <div className="post-content">
                <div className="post-top" title="Click to collapse/expand">
                  <div className="post-meta" onClick={e=>e.stopPropagation()} style={{display:"inline-block"}}>
                    <strong>{post.user}</strong>
                    <span className="route-tag">{post.route?.toLowerCase()}</span>
                    <small>{new Date(post.createdAt).toLocaleString()}{post.edited && " • edited"}</small>
                  </div>

                  <div className="post-actions">
                    <button onClick={()=>togglePostCollapse(post.id)}>
                      {collapsedPosts[post.id] ? "Expand Post" : "Collapse Post"}
                    </button>
                    {post.uid===uid && (
                      <div className="menu" onClick={e=>e.stopPropagation()}>
                        <button onClick={()=>setMenuOpen(menuOpen===post.id?null:post.id)}>⋯</button>
                        {menuOpen===post.id && (
                          <div className="dropdown">
                            <button onClick={()=>editPost(post)}>Edit</button>
                            <button onClick={()=>deletePost(post)}>Delete</button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {!collapsedPosts[post.id] && <>
                  <p>{post.content}</p>

                  {commentsByPost[post.id]?.length > 0 && (
                    <button className="toggle-comments" onClick={() =>
                      setCommentsHidden(prev => ({...prev,[post.id]: !prev[post.id]}))
                    }>
                      {commentsHidden[post.id] ? "Show Comments" : "Hide Comments"}
                    </button>
                  )}

                  {!commentsHidden[post.id] && (
                    <div className="comments">
                      {(commentsByPost[post.id] || []).map(c=>(
                        <Comment key={c.id} c={c} voteComment={voteComment} voting={voting} uid={uid} setMenuOpen={setMenuOpen} menuOpen={menuOpen} editComment={editComment} deleteComment={deleteComment} />
                      ))}

                      <AddComment postId={post.id} addComment={addComment} />
                    </div>
                  )}
                </>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

// COMMENT COMPONENT - No nested replies allowed
function Comment({c, voteComment, voting, uid, setMenuOpen, menuOpen, editComment, deleteComment}) {
  return (
    <div className="comment">
      <div className="vote-box">
        <button className={c.voters?.[uid]==="up"?"active":""} disabled={voting[c.id]} onClick={()=>voteComment(c,"up")}>⬆️</button>
        <span>{c.votes}</span>
        <button className={c.voters?.[uid]==="down"?"active":""} disabled={voting[c.id]} onClick={()=>voteComment(c,"down")}>⬇️</button>
      </div>
      <div className="comment-body">
        <div className="comment-top">
          <strong>{c.user}</strong>
          <small>{new Date(c.createdAt).toLocaleString()}{c.edited && " • edited"}</small>

          {c.uid===uid && (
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

        <p>{c.content}</p>
      </div>
    </div>
  )
}

// ADD COMMENT - only top-level replies allowed
function AddComment({postId, addComment}) {
  const [text,setText] = useState("");
  return (
    <div className="add-comment">
      <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a comment..." />
      <button onClick={()=>{
        addComment(postId,text);
        setText("");
      }}>Reply</button>
    </div>
  )
}