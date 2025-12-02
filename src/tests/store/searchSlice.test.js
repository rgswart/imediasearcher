// src/test/store/searchSlice.test.js //

// Imports //

//Import reducer functions to test
import reducer, {
  setQuery,
  setResults,
  setLoading,
  setError,
  setSelectedMediaType,
} from "../../store/searchSlice.js";

//Describe a test suite for searchSlice reducer dispatch actions
describe("searchSlice", () => {
  // Assign priors //

  //Set the initial state
  const initialState = {
    query: "",
    results: [],
    loading: false,
    error: null,
    selectedMediaType: "all",
  };

  // Define tests //

  //Test initial state
  test("should return the initial state", () => {
    //Define expected values
    expect(reducer(undefined, {})).toEqual(initialState);
  });

  //Test dispatching setQuery, which sets the query string
  test("should handle setQuery", () => {
    const action = setQuery("beatles");
    //Define expected values
    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      query: "beatles",
    });
  });

  //Test dispatching setResults, which maps and sets the search results
  test("should handle setResults", () => {
    const sampleResults = [
      {
        albumName: "Abbey Road",
        artistName: "The Beatles",
        trackName: "Come Together",
        albumCover: "cover.jpg",
        releaseDate: "1969-09-26",
        trackId: 1,
        mediaType: "song",
      },
    ];

    const action = setResults(sampleResults);
    //Define expected values
    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      results: sampleResults,
    });
  });

  //Test dispatching setLoading, which sets the loading state
  test("should handle setLoading", () => {
    const action = setLoading(true);
    //Define expected values
    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      loading: true,
    });
  });

  //Test dispatching setError, which sets the error message
  test("should handle setError", () => {
    const action = setError("Something went wrong");
    //Define expected values
    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      error: "Something went wrong",
    });
  });

  //Test dispatching setSelectedMediaType, which sets the selected media type
  test("should handle setSelectedMediaType", () => {
    const action = setSelectedMediaType("music");
    //Define expected values
    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      selectedMediaType: "music",
    });
  });
});
