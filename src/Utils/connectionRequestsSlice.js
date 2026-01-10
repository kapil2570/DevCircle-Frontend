import { createSlice } from "@reduxjs/toolkit";

const connectionRequestsSlice = createSlice({
    name: 'connectionRequests',
    initialState: null,
    reducers: {
        addConnectionRequets: (state, action) => action.payload,
        removeConnectionRequest: (state, action) => {
            const updatedRequestsList = state.filter((item) => item._id !== action.payload);
            return updatedRequestsList;
        }
    }
});

export const { addConnectionRequets, removeConnectionRequest } = connectionRequestsSlice.actions;
export default connectionRequestsSlice.reducer;