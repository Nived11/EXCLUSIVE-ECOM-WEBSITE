import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  fromPage: 'Home', // default page
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setFromPage: (state, action) => {
      state.fromPage = action.payload;
    },
    resetFromPage: (state) => {
      state.fromPage = 'Home';
    },
  },
});

export const { setFromPage, resetFromPage } = navigationSlice.actions;
export default navigationSlice.reducer;
