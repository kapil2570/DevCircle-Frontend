import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        loader: false
    },
    reducers: {
        showLoader: (state) => {
            state.loader = true;
        },
        hideLoader: (state) => {
            state.loader = false;
        }
    }
});

export const { showLoader, hideLoader } = uiSlice.actions;
export default uiSlice.reducer;