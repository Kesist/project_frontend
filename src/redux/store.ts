import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { bookSlice } from './features/bookSlice'

const persistConfig = {
  key: 'bookSlice',
  storage
}

const persistedReducer = persistReducer(persistConfig, bookSlice.reducer)

export const store = configureStore({
  reducer: {
    bookSlice: persistedReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false })
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
