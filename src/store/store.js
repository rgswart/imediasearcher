// src/store/store.js //

// Imports //

//Import redux toolkit
import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./searchSlice.js";
import favouritesReducer from "./favouritesSlice.js";
import favouritesModalVisReducer from "./uivisibility/favouritesModalVisSlice.js";
import clearConfirmModalVisReducer from "./uivisibility/clearConfirmModalVisSlice";

// Generate store //

const store = configureStore({
  //Declare reducers
  reducer: {
    search: searchReducer,
    favourites: favouritesReducer,
    favouritesModalVis: favouritesModalVisReducer,
    clearConfirmModalVis: clearConfirmModalVisReducer,
  },
});

//Export store
export default store;
