import { createSlice } from "@reduxjs/toolkit";

const connectionRequestsSlice = createSlice({
    name: 'connectionRequests',
    initialState: null,
    reducers: {
        addConnectionRequets: (state, action) => action.payload,
        removeConnectionRequest: (state, action) => null
    }
});

export const { addConnectionRequets, removeConnectionRequest } = connectionRequestsSlice.actions;
export default connectionRequestsSlice.reducer;