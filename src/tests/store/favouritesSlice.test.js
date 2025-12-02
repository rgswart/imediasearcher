// src/tests/store/favouritesSlice.test.js //

// Imports //

//Import reducer functions to test
import reducer, {
  addFavourite,
  removeFavourite,
  clearAllFavourites,
} from "../../store/favouritesSlice.js";

//Create mock (simulated) sessionStorage utility functions
jest.mock("../../utils/sessionStorageUtils.js", () => ({
  loadFromSessionStorage: jest.fn(() => []),
  saveToSessionStorage: jest.fn(),
}));

//Describe a test suite for favouritesSlice reducer dispatch actions
describe("favouritesSlice", () => {
  // Assign priors //

  //Set the initial state
  const initialState = [];

  //Simulated data to use in test payloads
  const sampleItem = {
    trackId: 123,
    albumName: "testAlbum",
    artistName: "testArtist",
    trackName: "testTrack",
    albumCover: "test.jpg",
    releaseDate: "2022-01-01",
    mediaType: "song",
  };

  // Define tests //

  //Test initial state
  test("Return the initial state", () => {
    expect(reducer(undefined, {})).toEqual(initialState);
  });

  //Test dispatching addFavourite, which adds an item to the state
  test("Handle addFavourite when item is not already in state", () => {
    const action = addFavourite(sampleItem);
    const newState = reducer(initialState, action);
    expect(newState).toEqual([sampleItem]);
  });

  //Test dispatching addFavourite when item already exists (should prevent duplicate items)
  test("should not add duplicate favourite", () => {
    const stateWithItem = [sampleItem];
    const action = addFavourite(sampleItem);
    const newState = reducer(stateWithItem, action);
    expect(newState).toEqual(stateWithItem);
  });

  //Test dispatching removeFavourite, which removes an item by trackId
  test("Handle removeFavourite", () => {
    const currentState = [sampleItem];
    const action = removeFavourite({ trackId: 123 });
    const newState = reducer(currentState, action);
    expect(newState).toEqual([]);
  });

  //Test dispatching clearAllFavourites, which resets the state to an empty array
  test("Handle clearAllFavourites", () => {
    const currentState = [sampleItem];
    const action = clearAllFavourites();
    const newState = reducer(currentState, action);
    expect(newState).toEqual([]);
  });
});
