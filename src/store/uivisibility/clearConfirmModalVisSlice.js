// src/store/uivisibility/clearConfirmModalVisSlice.js //

// Imports //

//Import redux toolkit
import { createSlice } from "@reduxjs/toolkit";

//Set initial state
const initialState = {
  showClearConfirm: false,
};

//Create the favouritesModalVisSlice reducer
const clearConfirmModalVisSlice = createSlice({
  name: "clearConfirmModalVis",
  initialState,
  reducers: {
    //openClearConfirm action to set showClearConfirm state to true
    openClearConfirm: (state) => {
      state.showClearConfirm = true;
    },
    //closeClearConfirm action to set showClearConfirm state to false
    closeClearConfirm: (state) => {
      state.showClearConfirm = false;
    },
  },
});

//export reducers
export const { openClearConfirm, closeClearConfirm } =
  clearConfirmModalVisSlice.actions;
export default clearConfirmModalVisSlice.reducer;
