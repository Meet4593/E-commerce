import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from 'redux'
import authReducer from '../features/authSlice'
import cartReducer from '../features/cartSlice'
import productReducer from '../features/productSlice'
import orderReducer from '../features/orderSlice'
import wishlistReducer from '../features/wishlistSlice'
import adminReducer from '../features/adminSlice'
import categoryReducer from '../features/categorySlice'
import sellerReducer from '../features/sellerSlice'

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user', 'token', 'isAuthenticated'],
}

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  cart: cartReducer,
  products: productReducer,
  orders: orderReducer,
  wishlist: wishlistReducer,
  admin: adminReducer,
  categories: categoryReducer,
  seller: sellerReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: import.meta.env.DEV,
})

export const persistor = persistStore(store)

export default store
