import { createSlice } from "@reduxjs/toolkit";

const onlineUsersSlice = createSlice({
    name: 'onlineUsers',
    initialState: [],
    reducers: {
        setOnlineUsers: (state, action) => action.payload,
        userOnline: (state, action) => {
            if(!state.includes(action.payload)) state.push(action.payload);
        },
        userOffline: (state, action) => {
            return state.filter((id) => id !== action.payload);
        }
    }
});


export const { setOnlineUsers, userOnline, userOffline } = onlineUsersSlice.actions;
export default onlineUsersSlice.reducer;