// src/store/searchSlice.js //

// Imports //

//Import redux toolkit
import { createSlice } from "@reduxjs/toolkit";

//Set initial state
const initialState = {
  query: "",
  results: [],
  loading: false,
  error: null,
  selectedMediaType: "all",
};

//Create the searchSlice reducer
const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    //Reducer state to handle search queries
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    //Reducer state to receive search results
    setResults: (state, action) => {
      //Map results
      state.results = action.payload.map((result) => ({
        albumName: result.albumName,
        artistName: result.artistName,
        trackName: result.trackName,
        albumCover: result.albumCover,
        releaseDate: result.releaseDate,
        trackId: result.trackId,
        mediaType: result.mediaType,
      }));
    },
    //Reducer to set loading state to handle loading icon
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    //Reducer to set error state to handle error messages
    setError: (state, action) => {
      state.error = action.payload;
    },
    //Reducer to set selected MediaType to handle search filtering
    setSelectedMediaType: (state, action) => {
      state.selectedMediaType = action.payload;
    },
  },
});

//Export reducers
export const {
  setQuery,
  setResults,
  setLoading,
  setError,
  setSelectedMediaType,
} = searchSlice.actions;
export default searchSlice.reducer;
