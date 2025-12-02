// src/tests/components/CompactFavourites.test.js //

// Imports //

//Import reducer functions from favourites slice
import favouritesReducer, {
  addFavourite,
  removeFavourite,
  clearAllFavourites,
} from "../../store/favouritesSlice";

//Import reducer functions from clearConfirmModal visibility slice
import clearConfirmReducer, {
  openClearConfirm,
  closeClearConfirm,
} from "../../store/uivisibility/clearConfirmModalVisSlice";

//Import reducer functions from favourites modal visibility slice
import favouritesModalReducer, {
  openFavModal,
} from "../../store/uivisibility/favouritesModalVisSlice";

//Create mock (simulated) sessionStorage utility functions
jest.mock("../../utils/sessionStorageUtils.js", () => ({
  loadFromSessionStorage: jest.fn(() => []),
  saveToSessionStorage: jest.fn(),
}));

// Describe test suite for CompactFavourites component
describe("CompactFavourites Redux logic", () => {
  // Assign priors //

  //Set an initial state for favourites
  const initialFavState = [];

  //Set an initial state for the confirm modal
  const initialConfirmState = {
    showClearConfirm: false,
  };

  //Simulated media item used as test payload
  const sampleItem = {
    trackId: 789,
    albumName: "exampleAlbum",
    artistName: "exampleArtist",
    trackName: "exampleTrack",
    albumCover: "example.jpg",
    releaseDate: "2023-05-05",
    mediaType: "song",
  };

  // Define tests //

  //Test adding a favourite item
  test("Handle addFavourite", () => {
    const action = addFavourite(sampleItem);
    const newState = favouritesReducer(initialFavState, action);
    expect(newState).toEqual([sampleItem]);
  });

  //Test preventing duplicate favourite
  test("Should not add duplicate favourite", () => {
    const currentState = [sampleItem];
    const action = addFavourite(sampleItem);
    const newState = favouritesReducer(currentState, action);
    expect(newState).toEqual(currentState);
  });

  //Test removing a favourite item
  test("Handle removeFavourite", () => {
    const currentState = [sampleItem];
    const action = removeFavourite(sampleItem);
    const newState = favouritesReducer(currentState, action);
    expect(newState).toEqual([]);
  });

  //Test clearing all favourites
  test("Handle clearAllFavourites", () => {
    const currentState = [sampleItem];
    const action = clearAllFavourites();
    const newState = favouritesReducer(currentState, action);
    expect(newState).toEqual([]);
  });

  //Test opening clear confirmation modal
  test("Open clear confirmation modal", () => {
    const action = openClearConfirm();
    const newState = clearConfirmReducer(initialConfirmState, action);
    expect(newState).toEqual({ showClearConfirm: true });
  });

  //Test closing clear confirmation modal
  test("Close clear confirmation modal", () => {
    const currentState = { showClearConfirm: true };
    const action = closeClearConfirm();
    const newState = clearConfirmReducer(currentState, action);
    expect(newState).toEqual({ showClearConfirm: false });
  });

  //Test opening full favourites modal
  test("Open full favourites modal", () => {
    const action = openFavModal();
    const newState = favouritesModalReducer(undefined, action);
    expect(newState).toEqual({ showFavModal: true });
  });
});
