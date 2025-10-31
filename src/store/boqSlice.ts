import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BOQState {
  data: any[];
}

const initialState: BOQState = {
  data: [],
};

export const boqSlice = createSlice({
  name: 'boq',
  initialState,
  reducers: {
    setBOQData: (state, action: PayloadAction<any[]>) => {
      state.data = action.payload;
    },
    clearBOQData: (state) => {
      state.data = [];
    },
  },
});

export const { setBOQData, clearBOQData } = boqSlice.actions;
export default boqSlice.reducer;
