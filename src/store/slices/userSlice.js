import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: {
    id: null,
    name: '',
    email: '',
    avatar: '',
  },
  preferences: {
    theme: 'light',
    language: 'en',
    notifications: true,
  },
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
      state.error = null;
    },
    
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    
    clearUser: (state) => {
      state.profile = initialState.profile;
      state.preferences = initialState.preferences;
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  updateProfile,
  updatePreferences,
  setLoading,
  setError,
  clearUser,
} = userSlice.actions;

export const selectUserProfile = (state) => state.user.profile;
export const selectUserPreferences = (state) => state.user.preferences;
export const selectUserLoading = (state) => state.user.isLoading;
export const selectUserError = (state) => state.user.error;

export default userSlice.reducer;
