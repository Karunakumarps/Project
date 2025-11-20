
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';

import authSlice  from './authSlice';
import profileReducer from './profileSlice';
import houseReducer from './houseSlice';
import boqReducer from './boqSlice';


const rootReducer = combineReducers({
  auth: authSlice,
  profile: profileReducer,
  house: houseReducer,
  boq: boqReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'profile', 'house', 'boq'], // Persist only these reducers
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Needed for redux-persist or non-serializable data
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);

// export type RootState = ReturnType;
// export type AppDispatch = typeof store.dispatch;
