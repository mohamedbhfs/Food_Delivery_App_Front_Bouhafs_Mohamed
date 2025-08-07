import { configureStore } from '@reduxjs/toolkit';
import { NotificationsReducers } from './NotificationsSlice';
const store = configureStore({
    reducer:{
        NotificationsReducers:NotificationsReducers,
    },
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

