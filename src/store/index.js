import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productsReducer from './productsSlice';
import categoriesReducer from './categoriesSlice';
import cartReducer from './cartSlice';
import ordersReducer from './ordersSlice';
import wishlistReducer from './wishlistSlice';
import notificationsReducer from './notificationsSlice';
import chatbotReducer from './chatbotSlice';
import usersReducer from './usersSlice';
import analyticsReducer from './analyticsSlice';
import settingsReducer from './settingsSlice';
import couponsReducer from './couponsSlice';
import deliveryZonesReducer from './deliveryZonesSlice';
import reviewsReducer from './reviewsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    categories: categoriesReducer,
    cart: cartReducer,
    orders: ordersReducer,
    wishlist: wishlistReducer,
    notifications: notificationsReducer,
    chatbot: chatbotReducer,
    users: usersReducer,
    analytics: analyticsReducer,
    settings: settingsReducer,
    coupons: couponsReducer,
    deliveryZones: deliveryZonesReducer,
    reviews: reviewsReducer,
  },
});

export default store;
