# React Redux Toolkit State Management Demo

This project demonstrates how to implement state management using Redux Toolkit in a React application.

## Features

- **Redux Toolkit Store**: Centralized state management
- **Feature Slices**: Organized state by feature (auth, user, UI, data)
- **Async Thunks**: Handle API calls and async operations
- **Redux DevTools**: Debug state changes in real-time
- **Custom Hooks**: Reusable hooks for common state patterns
- **TypeScript Ready**: Prepared for TypeScript migration

## Project Structure

```
src/
├── store/
│   ├── store.js          # Main store configuration
│   ├── hooks.js          # Custom Redux hooks
│   └── slices/
│       ├── authSlice.js  # Authentication state
│       ├── userSlice.js  # User profile state
│       ├── uiSlice.js    # UI state (theme, modals, etc.)
│       └── dataSlice.js  # Application data state
├── components/
│   ├── LoginForm.js      # Login component
│   ├── UserProfile.js    # User profile management
│   ├── PostsList.js      # Posts management
│   └── Sidebar.js        # Sidebar with notifications
├── App.js                # Main application component
└── index.js              # Application entry point
```

## Key Concepts Demonstrated

### 1. Store Configuration (`store/store.js`)
- `configureStore()`: Modern way to create Redux store
- Combines multiple reducers
- Enables Redux DevTools
- Configures middleware

### 2. Slices (`store/slices/`)
Each slice manages a specific part of the state:

- **authSlice**: Handles login/logout, user authentication
- **userSlice**: Manages user profile and preferences
- **uiSlice**: Controls UI state (theme, modals, notifications)
- **dataSlice**: Handles application data (posts, users, etc.)

### 3. Actions and Reducers
- **Synchronous Actions**: Direct state updates using `reducers`
- **Async Actions**: API calls using `createAsyncThunk`
- **Immer Integration**: Automatic immutable updates

### 4. Selectors
- Extract specific data from the store
- Memoized for performance
- Reusable across components

### 5. Component Integration
- `useSelector`: Access state in components
- `useDispatch`: Dispatch actions from components
- Custom hooks for common patterns

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

- **Email**: user@example.com
- **Password**: password

## Redux DevTools

1. Install Redux DevTools Extension in your browser
2. Open Developer Tools
3. Look for the "Redux" tab
4. See state changes in real-time as you interact with the app

## Key Learning Points

1. **State Organization**: How to structure state by feature
2. **Action Patterns**: Synchronous vs asynchronous actions
3. **Selector Usage**: Efficient data extraction from store
4. **Component Integration**: Connecting React components to Redux
5. **Error Handling**: Managing loading and error states
6. **Middleware**: Using Redux Toolkit's built-in middleware

## Next Steps

- Add TypeScript for better type safety
- Implement persistence with Redux Persist
- Add more complex async operations
- Implement optimistic updates
- Add unit tests for slices and components
