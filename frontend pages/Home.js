import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState({});
  const { user } = useAuth();

  const fetchPosts = () => {
    axios.get('http://localhost:5000/api/posts')
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to post');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/posts', { user: user.id, content, image });
      setContent('');
      setImage('');
      fetchPosts();
    } catch (err) {
      alert('Failed to post');
    }
  };

  const handleLike = async (postId) => {
    if (!user) {
      alert('Please login to like');
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/posts/${postId}/like`, { userId: user.id });
      fetchPosts();
    } catch (err) {
      alert('Failed to like');
    }
  };

  const loadComments = async (postId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/${postId}/comments`);
      setComments((prev) => ({ ...prev, [postId]: res.data }));
    } catch (err) {
      console.log(err);
    }
  };

  const handleComment = async (postId) => {
    if (!user) {
      alert('Please login to comment');
      return;
    }
    const text = commentText[postId];
    if (!text) return;
    try {
      await axios.post(`http://localhost:5000/api/posts/${postId}/comments`, { userId: user.id, text });
      setCommentText((prev) => ({ ...prev, [postId]: '' }));
      loadComments(postId);
    } catch (err) {
      alert('Failed to comment');
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: '0 auto', backgroundColor: '#eaf3ff', minHeight: '100vh' }}>
      <h1>Feed</h1>

      {user && (
        <form onSubmit={handlePost} style={{ marginBottom: '30px', background: '#fff', padding: '15px', borderRadius: '8px' }}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            required
            style={{ width: '100%', padding: '10px', minHeight: '80px', boxSizing: 'border-box' }}
          />
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image URL (optional)"
            style={{ width: '100%', padding: '10px', marginTop: '10px', boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ marginTop: '10px', padding: '8px 20px', background: '#222', color: '#fff', border: 'none', borderRadius: '5px' }}>
            Post
          </button>
        </form>
      )}

      {posts.map((post) => (
        <div key={post._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '15px', background: '#fff' }}>
          <strong>{post.user?.name || 'Unknown'}</strong>
          <p>{post.content}</p>
          {post.image && (
            <img src={post.image} alt="post" style={{ width: '100%', borderRadius: '8px', marginBottom: '10px' }} />
          )}
          <button onClick={() => handleLike(post._id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            ❤️ {post.likes.length}
          </button>
          <button onClick={() => loadComments(post._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '10px' }}>
            💬 Comments
          </button>

          {comments[post._id] && (
            <div style={{ marginTop: '10px', paddingLeft: '10px', borderLeft: '2px solid #eee' }}>
              {comments[post._id].map((c) => (
                <p key={c._id}><strong>{c.user?.name}:</strong> {c.text}</p>
              ))}
              <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
                <input
                  value={commentText[post._id] || ''}
                  onChange={(e) => setCommentText((prev) => ({ ...prev, [post._id]: e.target.value }))}
                  placeholder="Write a comment..."
                  style={{ flex: 1, padding: '5px' }}
                />
                <button onClick={() => handleComment(post._id)} style={{ padding: '5px 10px' }}>
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;