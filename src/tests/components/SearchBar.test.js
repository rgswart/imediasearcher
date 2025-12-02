// src/tests/components/SearchBar.test.js //

// Imports //

// Import the new search utility to be mocked
import { searchMedia } from "../../utils/itunesSearch.js";

// Import reducer functions
import searchReducer, {
  setQuery,
  setResults,
  setLoading,
  setError,
  setSelectedMediaType,
} from "../../store/searchSlice";

// Create mock (simulated) searchMedia for API calls
jest.mock("../../utils/itunesSearch.js");

// Describe test suite for SearchBar component
describe("SearchApp Redux tests", () => {
  // Assign priors //

  // Set an initial state for the search reducer
  const initialState = {
    query: "",
    results: [],
    loading: false,
    error: null,
    selectedMediaType: "all",
  };

  // Define tests //

  // Test setting the search query string in state
  test("Handle setQuery", () => {
    const action = setQuery("Beatles");
    const newState = searchReducer(initialState, action);
    // Define expected values
    expect(newState.query).toBe("Beatles");
  });

  // Test setting the search results array in state
  test("Handle setResults", () => {
    const mockResults = [{ trackName: "Hey Jude" }];
    const action = setResults(mockResults);
    const newState = searchReducer(initialState, action);
    expect(newState.results).toEqual(mockResults);
  });

  // Test toggling the loading state
  test("Handle setLoading", () => {
    const action = setLoading(true);
    const newState = searchReducer(initialState, action);
    expect(newState.loading).toBe(true);
  });

  // Test error message handling
  test("Handle setError", () => {
    const action = setError("Error occurred");
    const newState = searchReducer(initialState, action);
    expect(newState.error).toBe("Error occurred");
  });

  // Test selecting a specific media type
  test("Handle setSelectedMediaType", () => {
    const action = setSelectedMediaType("music");
    const newState = searchReducer(initialState, action);
    expect(newState.selectedMediaType).toBe("music");
  });

  // Describe test suite for performSearch function
  describe("performSearch async logic", () => {
    // Assign priors //
    let dispatch;

    // This helper function simulates the performSearch logic from the component for testing purposes.
    const createPerformSearch = (mediaType) => async (searchTerm) => {
      // Early return for when searchTerm is empty
      if (!searchTerm || searchTerm.trim() === "") {
        dispatch(setResults([]));
        return;
      }

      // Dispatch setLoading action and setError actions
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        // Use the mocked searchMedia utility
        const results = await searchMedia(searchTerm, mediaType);
        // Dispatch returned results from the API
        dispatch(setResults(results));
      } catch (error) {
        // On failure, dispatch setError action
        dispatch(
          setError(
            error.message ||
              "Failed to fetch search results. Please try refresh page and try again."
          )
        );
        console.error("Error fetching search results:", error);
      } finally {
        // Stop loading spinner
        dispatch(setLoading(false));
      }
    };

    // Runs before each test
    beforeEach(() => {
      dispatch = jest.fn();
      jest.clearAllMocks();
    });

    // Test API call with mediaType but empty Query
    test("Skip API call if input is empty", async () => {
      const performSearch = createPerformSearch("music");
      await performSearch("   ");

      expect(dispatch).toHaveBeenCalledWith(setResults([]));
      // Check that the mocked searchMedia was not called
      expect(searchMedia).not.toHaveBeenCalled();
    });

    // Test performSearch with Query and mediaType
    test("Dispatch results on successful API response", async () => {
      // Simulate the response value
      const mockResults = [{ trackName: "Let It Be" }];
      // Mock the resolved value for searchMedia
      searchMedia.mockResolvedValue(mockResults);

      // Simulate the performSearch action with "music" mediaType and Query "Beatles"
      const performSearch = createPerformSearch("music");
      await performSearch("Beatles");

      // Define expected values
      expect(dispatch).toHaveBeenCalledWith(setLoading(true));
      expect(dispatch).toHaveBeenCalledWith(setError(null));
      // Check if searchMedia was called with the correct arguments
      expect(searchMedia).toHaveBeenCalledWith("Beatles", "music");
      expect(dispatch).toHaveBeenCalledWith(setResults(mockResults));
      expect(dispatch).toHaveBeenCalledWith(setLoading(false));
    });

    // Test a failed API request
    test("Dispatch error on API failure", async () => {
      const mockError = new Error("Network error");
      // Mock the rejected value for searchMedia
      searchMedia.mockRejectedValue(mockError);

      const performSearch = createPerformSearch("movie");
      await performSearch("Inception");

      // Assert the sequence of dispatch calls
      expect(dispatch).toHaveBeenCalledTimes(4);
      expect(dispatch).toHaveBeenNthCalledWith(1, setLoading(true));
      expect(dispatch).toHaveBeenNthCalledWith(2, setError(null));
      expect(dispatch).toHaveBeenNthCalledWith(3, setError("Network error"));
      expect(dispatch).toHaveBeenNthCalledWith(4, setLoading(false));
    });
  });

  // Describe test suite for input debounce behavior
  describe("Debounce behavior for search input", () => {
    // Assign priors //
    let dispatch;
    let debounceTimerRef;

    // Runs before each test
    beforeEach(() => {
      jest.useFakeTimers();
      dispatch = jest.fn();
      debounceTimerRef = { current: null };
    });

    // Mock (simulate) handleChangeWithDebounce function
    const handleInputChangeWithDebounce = (
      event,
      formikHandleChange,
      performSearch
    ) => {
      const value = event.target.value;

      // Trigger Formik's change handler for form state
      formikHandleChange(event);

      // Update Redux query state
      dispatch(setQuery(value));

      // Clear any existing debounce timer before creating a new one
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

      // Set a new debounce timer (500ms delay before search)
      debounceTimerRef.current = setTimeout(() => {
        performSearch(value);
      }, 500);

      // If input is blank or whitespace, clear search results
      if (value.trim() === "") {
        dispatch(setResults([]));
      }
    };

    // Test clear results if input is only whitespace
    test("Clear results if input is only whitespace", () => {
      const mockEvent = { target: { value: "   " } };
      const mockHandleChange = jest.fn();
      const mockPerformSearch = jest.fn();

      // Mock (simulate) handleInputChangeWithDebounce function call
      handleInputChangeWithDebounce(
        mockEvent,
        mockHandleChange,
        mockPerformSearch
      );

      // Confirm dispatch to clear results was called
      expect(dispatch).toHaveBeenCalledWith(setResults([]));
    });
  });
});
