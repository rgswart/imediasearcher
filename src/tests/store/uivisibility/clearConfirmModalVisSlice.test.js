// src/tests/store/uivisibility/clearConfirmModalVisSlice.test.js //

// Imports //

//Import reducer and actions to test
import clearConfirmReducer, {
  openClearConfirm,
  closeClearConfirm,
} from "../../../store/uivisibility/clearConfirmModalVisSlice";

// Describe test suite for clearConfirmModalVisSlice reducer
describe("clearConfirmModalVisSlice Redux tests", () => {
  //Set initial state
  const initialState = { showClearConfirm: false };

  //Test opening clear confirmation modal
  test("Open clear confirmation modal", () => {
    const action = openClearConfirm();
    const newState = clearConfirmReducer(initialState, action);
    expect(newState).toEqual({ showClearConfirm: true });
  });

  //Test closing clear confirmation modal
  test("Close clear confirmation modal", () => {
    const currentState = { showClearConfirm: true };
    const action = closeClearConfirm();
    const newState = clearConfirmReducer(currentState, action);
    expect(newState).toEqual({ showClearConfirm: false });
  });
});
