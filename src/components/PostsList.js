import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  selectPosts, 
  selectDataLoading, 
  selectDataError,
  fetchPosts, 
  createPost, 
  deletePost 
} from '../store/slices/dataSlice';
import { addNotification } from '../store/slices/uiSlice';

function PostsList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectPosts);
  const isLoading = useSelector(selectDataLoading);
  const error = useSelector(selectDataError);
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
  });

  // Fetch posts when component mounts
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPost(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    
    if (!newPost.title.trim() || !newPost.content.trim()) {
      dispatch(addNotification({
        message: 'Please fill in all fields',
        type: 'error',
      }));
      return;
    }

    try {
      const result = await dispatch(createPost(newPost));
      
      if (createPost.fulfilled.match(result)) {
        dispatch(addNotification({
          message: 'Post created successfully!',
          type: 'success',
        }));
        setNewPost({ title: '', content: '' });
        setShowCreateForm(false);
      }
    } catch (err) {
      dispatch(addNotification({
        message: 'Failed to create post',
        type: 'error',
      }));
    }
  };

  const handleDeletePost = (postId) => {
    dispatch(deletePost(postId));
    dispatch(addNotification({
      message: 'Post deleted successfully!',
      type: 'success',
    }));
  };

  const handleRefresh = () => {
    dispatch(fetchPosts());
  };

  if (isLoading && posts.length === 0) {
    return (
      <div className="card">
        <div className="loading">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Posts</h2>
        <div>
          <button onClick={handleRefresh} className="button">
            Refresh
          </button>
          <button 
            onClick={() => setShowCreateForm(!showCreateForm)} 
            className="button"
          >
            {showCreateForm ? 'Cancel' : 'Create Post'}
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          Error: {error}
        </div>
      )}

      {showCreateForm && (
        <form onSubmit={handleCreatePost} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}>
          <h3>Create New Post</h3>
          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={newPost.title}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="content">Content:</label>
            <textarea
              id="content"
              name="content"
              value={newPost.content}
              onChange={handleInputChange}
              rows="4"
              required
            />
          </div>
          <button type="submit" className="button" disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      )}

      <div className="posts-list">
        {posts.length === 0 ? (
          <p>No posts available. Create your first post!</p>
        ) : (
          posts.map(post => (
            <div key={post.id} className="post-item" style={{ 
              border: '1px solid #eee', 
              borderRadius: '4px', 
              padding: '1rem', 
              margin: '0.5rem 0',
              backgroundColor: '#f9f9f9'
            }}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginTop: '0.5rem',
                fontSize: '0.9rem',
                color: '#666'
              }}>
                <span>By: {post.author}</span>
                <button 
                  onClick={() => handleDeletePost(post.id)}
                  className="button danger"
                  style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PostsList;
