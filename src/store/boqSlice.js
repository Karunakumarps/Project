import { createSlice} from '@reduxjs/toolkit';


const initialState = {
  data: [],
};

export const boqSlice = createSlice({
  name: 'boq',
  initialState,
  reducers: {
    setBOQData: (state, action) => {
      state.data = action.payload;
    },
    clearBOQData: (state) => {
      state.data = [];
    },
  },
});

export const { setBOQData, clearBOQData } = boqSlice.actions;
export default boqSlice.reducer;
