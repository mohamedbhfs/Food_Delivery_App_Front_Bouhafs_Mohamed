import { createSlice } from '@reduxjs/toolkit';
import { NotificationType } from '../Types/NotificationType';
import { PayloadAction } from '@reduxjs/toolkit';
const initialState:NotificationType[] = [];
const NotificationsSlice = createSlice(
    {
        name:'NotificationsSlice',
        initialState,
        reducers:{
            addNotification:(state,action:PayloadAction<NotificationType>)=>{
                state.unshift(action.payload);
            },
            updateAllNotification:(state,action:PayloadAction<NotificationType[]>)=>{
                return action.payload;
            },
        },
    }
);
export const NotificationsReducers = NotificationsSlice.reducer;
export const {addNotification} = NotificationsSlice.actions;
export const {updateAllNotification} =NotificationsSlice.actions;
