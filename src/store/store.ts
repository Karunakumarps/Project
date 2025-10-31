// // import { configureStore } from '@reduxjs/toolkit';
// // import authReducer from './authSlice';
// // import profileReducer from './profileSlice';
// // import houseReducer from './houseSlice';

// // export const store = configureStore({
// //   reducer: {
// //     auth: authReducer,
// //     profile: profileReducer,
// //     house: houseReducer,
// //   },
// //   middleware: (getDefaultMiddleware) => getDefaultMiddleware({
// //     serializableCheck: false, // Helps if you're storing non-serializable values like Dates
// //   }),
// //   devTools: process.env.NODE_ENV !== 'production', // Enables Redux DevTools in development
// // });

// // export type RootState = ReturnType<typeof store.getState>;
// // export type AppDispatch = typeof store.dispatch;
// // store/store.ts
// import { configureStore } from '@reduxjs/toolkit';
// import { persistStore, persistReducer } from 'redux-persist';
// import storage from 'redux-persist/lib/storage';
// import { combineReducers } from 'redux';

// import authReducer from './authSlice';
// import profileReducer from './profileSlice';
// import houseReducer from './houseSlice';

// const rootReducer = combineReducers({
//   auth: authReducer,
//   profile: profileReducer,
//   house: houseReducer,
// });

// const persistConfig = {
//   key: 'root',
//   storage,
// };

// const persistedReducer = persistReducer(persistConfig, rootReducer);

// export const store = configureStore({
//   reducer: persistedReducer,
// });

// export const persistor = persistStore(store); // <-- THIS LINE must exist

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';

import authReducer from './authSlice';
import profileReducer from './profileSlice';
import houseReducer from './houseSlice';
import boqReducer from './boqSlice';


const rootReducer = combineReducers({
  auth: authReducer,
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

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
