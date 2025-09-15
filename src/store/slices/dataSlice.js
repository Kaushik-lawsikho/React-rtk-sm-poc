import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock API functions
const mockFetchPosts = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return [
    { id: 1, title: 'First Post', content: 'This is the first post', author: 'John Doe' },
    { id: 2, title: 'Second Post', content: 'This is the second post', author: 'Jane Smith' },
    { id: 3, title: 'Third Post', content: 'This is the third post', author: 'Bob Johnson' },
  ];
};

const mockCreatePost = async (postData) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    id: Date.now(),
    ...postData,
    author: 'Current User',
    createdAt: new Date().toISOString(),
  };
};

// Async thunks
export const fetchPosts = createAsyncThunk(
  'data/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const posts = await mockFetchPosts();
      return posts;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'data/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const newPost = await mockCreatePost(postData);
      return newPost;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state for data
const initialState = {
  posts: [],
  users: [],
  comments: [],
  isLoading: false,
  error: null,
  lastFetch: null,
};

// Create the data slice
const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    // Action: Add post locally (optimistic update)
    addPost: (state, action) => {
      state.posts.unshift(action.payload);
    },
    
    // Action: Update post
    updatePost: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.posts.findIndex(post => post.id === id);
      if (index !== -1) {
        state.posts[index] = { ...state.posts[index], ...updates };
      }
    },
    
    // Action: Delete post
    deletePost: (state, action) => {
      state.posts = state.posts.filter(post => post.id !== action.payload);
    },
    
    // Action: Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Action: Clear all data
    clearData: (state) => {
      state.posts = [];
      state.users = [];
      state.comments = [];
      state.error = null;
    },
  },
  
  // Handle async thunk actions
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts = action.payload;
        state.lastFetch = new Date().toISOString();
        state.error = null;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Create post
      .addCase(createPost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts.unshift(action.payload);
        state.error = null;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

// Export actions
export const {
  addPost,
  updatePost,
  deletePost,
  clearError,
  clearData,
} = dataSlice.actions;

// Export selectors
export const selectPosts = (state) => state.data.posts;
export const selectUsers = (state) => state.data.users;
export const selectComments = (state) => state.data.comments;
export const selectDataLoading = (state) => state.data.isLoading;
export const selectDataError = (state) => state.data.error;
export const selectLastFetch = (state) => state.data.lastFetch;

// Export the reducer
export default dataSlice.reducer;
