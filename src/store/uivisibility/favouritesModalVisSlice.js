// src/store/uivisibility/favouritesModalVisSlice.js //

// Imports //

//Import redux toolkit
import { createSlice } from "@reduxjs/toolkit";

//Set initial state
const initialState = {
  showFavModal: false,
};

//Create the favouritesModalVisSlice reducer
const favouritesModalVisSlice = createSlice({
  name: "favouritesModalVis",
  initialState,
  reducers: {
    //openFavModal action to set showFavModal state to true
    openFavModal(state) {
      state.showFavModal = true;
    },
    //closeFavModal action to set showFavModal state to false
    closeFavModal(state) {
      state.showFavModal = false;
    },
  },
});

//export reducers
export const { openFavModal, closeFavModal } = favouritesModalVisSlice.actions;
export default favouritesModalVisSlice.reducer;
