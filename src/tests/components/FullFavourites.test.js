// src/tests/components/FullFavourites.test.js //

// Imports //

//Import reducer functions from favourites slice
import favouritesReducer, {
  addFavourite,
  removeFavourite,
  clearAllFavourites,
} from "../../store/favouritesSlice.js";

//Import reducer functions from clearConfirmModal visibility slice
import clearConfirmReducer, {
  openClearConfirm,
  closeClearConfirm,
} from "../../store/uivisibility/clearConfirmModalVisSlice.js";

//Import reducer functions from favourites modal visibility slice
import favouritesModalReducer, {
  closeFavModal,
} from "../../store/uivisibility/favouritesModalVisSlice.js";

//Create mock (simulated) sessionStorage utility functions
jest.mock("../../utils/sessionStorageUtils.js", () => ({
  loadFromSessionStorage: jest.fn(() => []),
  saveToSessionStorage: jest.fn(),
}));

// Describe test suite for FullFavourites component
describe("FullFavourites Redux tests", () => {
  // Assign priors //

  //Set initial state for favourites
  const initialFavState = [];

  //Set initial state for the clear confirm modal
  const initialConfirmState = {
    showClearConfirm: false,
  };

  //Set initial state for the favourites modal
  const initialFavouritesModalState = {
    showFavModal: true,
  };

  //Simulated media item used as test payload
  const sampleItem = {
    trackId: 456,
    albumName: "testAlbum",
    artistName: "testArtist",
    trackName: "testTrack",
    albumCover: "test.jpg",
    releaseDate: "2023-01-01",
    mediaType: "movie",
  };

  // Define tests //

  //Test adding a favourite
  test("Handle addFavourite", () => {
    const action = addFavourite(sampleItem);
    const newState = favouritesReducer(initialFavState, action);
    expect(newState).toEqual([sampleItem]);
  });

  //Test removing a favourite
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

  //Test opening the confirm modal
  test("Open clear confirmation modal", () => {
    const action = openClearConfirm();
    const newState = clearConfirmReducer(initialConfirmState, action);
    expect(newState).toEqual({ showClearConfirm: true });
  });

  //Test closing the confirm modal
  test("Close clear confirmation modal", () => {
    const currentState = { showClearConfirm: true };
    const action = closeClearConfirm();
    const newState = clearConfirmReducer(currentState, action);
    expect(newState).toEqual({ showClearConfirm: false });
  });

  //Test closing the favourites modal
  test("Close favourites modal", () => {
    const action = closeFavModal();
    const newState = favouritesModalReducer(
      initialFavouritesModalState,
      action
    );
    expect(newState).toEqual({ showFavModal: false });
  });
});
