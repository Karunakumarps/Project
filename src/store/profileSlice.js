import { createSlice } from '@reduxjs/toolkit';
// import { ProfileState, UserProfile } from '../types/profile';

const initialState = {
  data: null,
  loading: false,
  error: null,
  formData: {
    location: '',
    siteName: '',
    towerName: '',
    flatNumber: '',    
    floor: ''
  }
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };   
    }
  }
});

export const { setProfile, setLoading, setError,setFormData } = profileSlice.actions;
export default profileSlice.reducer;