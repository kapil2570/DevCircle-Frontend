import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import connectionsReducer from "./connectionsSlice";
import connectionRequestsReducer from "./connectionRequestsSlice"
import uiReducer from "./uiSlice";
import onlineUsersReducer from "./onlineUsersSlice";

const appStore = configureStore({
    reducer: {
        user: userReducer,
        feed: feedReducer,
        connections: connectionsReducer,
        connectionRequests: connectionRequestsReducer,
        ui: uiReducer,
        onlineUsers: onlineUsersReducer
    }
})

export default appStore;