// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { AuthState, TempUser } from '../types/auth';
import { createSlice} from '@reduxjs/toolkit';

//UPDATED: Load from localStorage if available
const savedUser = localStorage.getItem('user');

const initialState= {
  user: savedUser ? JSON.parse(savedUser) : null, // parse saved user
  loading: false,
  error: null,
  role: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action) => {
    state.role = action.payload;
    },

    setUser: (state, action) => {
      state.user = action.payload;
      state.role = action.payload?.role ?? null;
      state.loading = false;
      state.error = null;
      // UPDATED: Save user to localStorage
      if (action.payload) {
        localStorage.setItem('user', JSON.stringify(action.payload));
      } else {
        localStorage.removeItem('user');
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
         //UPDATED: Clear user from localStorage
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }
});

export const { setUser, setLoading, setError, logout } = authSlice.actions;
export default authSlice.reducer;