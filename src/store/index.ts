import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from './api/authApi';
import { menuApi } from './api/menuApi';
import { vendorApi } from './api/vendorApi';
import { cartApi } from './api/cartApi';
import { wishlistApi } from './api/wishlistApi';
import { bidApi } from './api/bidApi';
import { orderApi } from './api/orderApi';
import { paymentApi } from './api/paymentApi';
import { reviewApi } from './api/reviewApi';
import { notificationApi } from './api/notificationApi';
import { loyaltyApi } from './api/loyaltyApi';
import { supportApi } from './api/supportApi';
import { chatApi } from './api/chatApi';
import { userApi } from './api/userApi';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import notificationReducer from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    // RTK Query APIs
    [authApi.reducerPath]: authApi.reducer,
    [menuApi.reducerPath]: menuApi.reducer,
    [vendorApi.reducerPath]: vendorApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [wishlistApi.reducerPath]: wishlistApi.reducer,
    [bidApi.reducerPath]: bidApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [paymentApi.reducerPath]: paymentApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
    [loyaltyApi.reducerPath]: loyaltyApi.reducer,
    [supportApi.reducerPath]: supportApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    
    // Regular slices
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      menuApi.middleware,
      vendorApi.middleware,
      cartApi.middleware,
      wishlistApi.middleware,
      bidApi.middleware,
      orderApi.middleware,
      paymentApi.middleware,
      reviewApi.middleware,
      notificationApi.middleware,
      loyaltyApi.middleware,
      supportApi.middleware,
      chatApi.middleware,
      userApi.middleware
    ),
});

// Setup listeners for refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
