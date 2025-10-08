import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from '../slices/navigationslice';

const store = configureStore({
  reducer: {
    breadcrumb: navigationReducer, // ✅ name matches useSelector
  },
});

export default store;
