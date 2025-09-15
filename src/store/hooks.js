// Custom hooks for Redux Toolkit
import { useDispatch, useSelector } from 'react-redux';

// Custom hook for typed dispatch and selector
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

// Custom hook for auth state
export const useAuth = () => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const user = useSelector(state => state.auth.user);
  const loading = useSelector(state => state.auth.isLoading);
  const error = useSelector(state => state.auth.error);
  
  return { isAuthenticated, user, loading, error };
};

// Custom hook for user profile
export const useUserProfile = () => {
  const profile = useSelector(state => state.user.profile);
  const preferences = useSelector(state => state.user.preferences);
  const loading = useSelector(state => state.user.isLoading);
  const error = useSelector(state => state.user.error);
  
  return { profile, preferences, loading, error };
};

// Custom hook for UI state
export const useUI = () => {
  const theme = useSelector(state => state.ui.theme);
  const sidebarOpen = useSelector(state => state.ui.sidebarOpen);
  const notifications = useSelector(state => state.ui.notifications);
  
  return { theme, sidebarOpen, notifications };
};

// Custom hook for data
export const useData = () => {
  const posts = useSelector(state => state.data.posts);
  const loading = useSelector(state => state.data.isLoading);
  const error = useSelector(state => state.data.error);
  
  return { posts, loading, error };
};
