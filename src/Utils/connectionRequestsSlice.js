import { createSlice } from "@reduxjs/toolkit";

const connectionRequestsSlice = createSlice({
    name: 'connectionRequests',
    initialState: null,
    reducers: {
        addConnectionRequets: (state, action) => action.payload,
        removeConnectionRequest: (state, action) => {
            const updatedRequestsList = state.filter((item) => item._id !== action.payload);
            return updatedRequestsList;
        },
        clearConnectionRequests: (state, action) => null
    }
});

export const { addConnectionRequets, removeConnectionRequest, clearConnectionRequests } = connectionRequestsSlice.actions;
export default connectionRequestsSlice.reducer;