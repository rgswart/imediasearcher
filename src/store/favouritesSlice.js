// src/store/favoritesSlice.js //

// Imports //

//Import redux toolkit
import { createSlice } from "@reduxjs/toolkit";
//Import utils for saving to and loading from sessionStorage
import {
  loadFromSessionStorage,
  saveToSessionStorage,
} from "../utils/sessionStorageUtils.js";

//Load favourites from sessionStorage
//(default to empty array if sessionStorage("favourites") is empty)
const initialState = loadFromSessionStorage("favourites", []);

//Create the favouritesSlice reducer
const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    //Reducer state to handle adding items to favourites
    addFavourite: (state, action) => {
      //Only add item if the trackId does not match existing favourite
      if (!state.find((item) => item.trackId === action.payload.trackId)) {
        //Push the payload to the state array
        state.push(action.payload);
        //Save the state array to sessionStorage under "favourites"
        saveToSessionStorage("favourites", state);
      }
    },
    //Reducer state to handle adding removing items from favourites
    removeFavourite: (state, action) => {
      //Generate a new filtered array without the item with a matching trackId
      const newState = state.filter(
        (item) => item.trackId !== action.payload.trackId
      );
      //Update sessionStorage with the new state
      saveToSessionStorage("favourites", newState);
      //Replace the existing state with the new state
      return newState;
    },
    //Reducer to reset state to and sessionStorage to empty arrays
    clearAllFavourites: (state) => {
      //Reset sessionStorage "favourites" to empty array
      saveToSessionStorage("favourites", []);
      //Set the reducer state to an empty array
      return [];
    },
  },
});

//Export reducers
export const { addFavourite, removeFavourite, clearAllFavourites } =
  favouritesSlice.actions;
export default favouritesSlice.reducer;
