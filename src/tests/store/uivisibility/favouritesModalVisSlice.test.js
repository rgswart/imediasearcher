// src/tests/store/uivisibility/favouritesModalVisSlice.test.js //

// Imports //

//Import reducer functions to test
import reducer, {
  openFavModal,
  closeFavModal,
} from "../../../store/uivisibility/favouritesModalVisSlice.js";

//Describe a test suite for favouritesModalVisSlice reducer dispatch actions
describe("favouritesModalVisSlice", () => {
  // Assign priors //

  //Set the initial state
  const initialState = { showFavModal: false };

  // Define tests //

  //Test initial state
  test("should return the initial state", () => {
    //Define expected values
    expect(reducer(undefined, {})).toEqual(initialState);
  });

  //Test dispatching openFavModal, which sets showFavModal to true
  test("should handle openFavModal", () => {
    //Define expected values
    expect(reducer(initialState, openFavModal())).toEqual({
      showFavModal: true,
    });
  });

  //Test dispatching closeFavModal, which sets showFavModal to false
  test("should handle closeFavModal", () => {
    const currentState = { showFavModal: true };
    //Define expected values
    expect(reducer(currentState, closeFavModal())).toEqual({
      showFavModal: false,
    });
  });
});
