// src/components/SearchBar.js //

// Imports //

//Import Formik
import { Formik, Form } from "formik";

//Import Bootstrap components
import {
  FormControl,
  Button,
  InputGroup,
  Container,
  Dropdown,
  DropdownButton,
  Spinner,
} from "react-bootstrap";

//Import React and Redux hooks
import { useDispatch, useSelector } from "react-redux";
import { useRef, useEffect } from "react";

//Import Redux actions
import {
  setQuery,
  setResults,
  setLoading,
  setError,
  setSelectedMediaType,
} from "../store/searchSlice.js";

//Import the search utility instead of axiosInstance
import { searchMedia } from "../utils/itunesSearch.js";

// Functionality //

//Search component containing a search bar and media filter
function SearchApp() {
  const dispatch = useDispatch();

  //Import Redux states for search
  const query = useSelector((state) => state.search.query);
  const loading = useSelector((state) => state.search.loading);
  const error = useSelector((state) => state.search.error);
  const selectedMediaType = useSelector(
    (state) => state.search.selectedMediaType
  );

  //Define supported media types for filtering
  const mediaTypes = [
    { key: "all", label: "All" },
    { key: "movie", label: "Movie" },
    { key: "podcast", label: "Podcast" },
    { key: "music", label: "Music" },
    { key: "musicVideo", label: "Music Video" },
    { key: "audiobook", label: "Audiobook" },
    { key: "shortFilm", label: "Short Film" },
    { key: "tvShow", label: "TV Show" },
    { key: "software", label: "Software" },
    { key: "ebook", label: "Ebook" },
  ];

  //Ref used to hold debounce timeout ID
  const debounceTimerRef = useRef(null);

  //Function to perform search request with optional media type filter
  const performSearch = async (searchTerm) => {
    //Return early if empty string
    if (!searchTerm || searchTerm.trim() === "") {
      dispatch(setResults([]));
      return;
    }

    //Set loading state and clear errors
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      // Use the searchMedia utility to make direct calls to the iTunes API
      const results = await searchMedia(searchTerm, selectedMediaType);

      //Update results state with the data
      dispatch(setResults(results));
    } catch (error) {
      //Handle errors and log them
      dispatch(
        setError(
          error.message ||
            "Failed to fetch search results. Please try refresh page and try again."
        )
      );
      console.error("Error fetching search results:", error);
    } finally {
      //Stop loading spinner
      dispatch(setLoading(false));
    }
  };

  //Handle input with 500ms debounce to limit API requests
  const handleInputChangeWithDebounce = (event, formikHandleChange) => {
    const value = event.target.value;

    //Trigger Formik change handler
    formikHandleChange(event);

    //Update query in Redux
    dispatch(setQuery(value));

    //Clear existing debounce timer
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    //Start new debounce timer
    debounceTimerRef.current = setTimeout(() => {
      performSearch(value);
    }, 500);

    //Clear results if input is empty
    if (value.trim() === "") {
      dispatch(setResults([]));
    }
  };

  //Force immediate search
  const handleSearchNow = () => {
    //Cancel debounce if active
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    //Run search immediately
    performSearch(query);
  };

  //Trigger search on mount or when query or media type changes
  useEffect(() => {
    //Only search if query is not empty
    if (query.trim() !== "") {
      performSearch(query);
    }
  }, [query, selectedMediaType]); // This now listens to changes in `query` and `selectedMediaType`

  // Render section //
  return (
    //Set top margin of bootstrap size 5 (mt-5)
    <Container className="mt-5">
      {/*Formik form with controlled query value
      Assign onSubmit event handler*/}
      <Formik initialValues={{ query: query }} onSubmit={() => {}}>
        {({ handleChange, values }) => (
          <Form
            //Prevent default submission, use custom handler
            onSubmit={(event) => {
              event.preventDefault();
              handleSearchNow();
            }}
            //Assign a bottom margin of bootstrap size 5
            className="mb-5"
          >
            <InputGroup className="mb-3">
              {/*Dropdown for selecting media type filter*/}
              <DropdownButton
                //Set button styling
                variant="outline-primary"
                //Label for screen readers describing this dropdown
                aria-label="Filter by media type"
                //Set currently selected label as title
                title={
                  mediaTypes.find((m) => m.key === selectedMediaType)?.label ||
                  "All"
                }
                id="media-type-dropdown"
                //Update media type on selection
                onSelect={(eventKey) =>
                  dispatch(setSelectedMediaType(eventKey))
                }
              >
                {/*Render each dropdown option from mediaTypes array*/}
                {mediaTypes.map(({ key, label }) => (
                  <Dropdown.Item key={key} eventKey={key}>
                    {label}
                  </Dropdown.Item>
                ))}
              </DropdownButton>

              {/*Search input field*/}
              <FormControl
                name="query"
                //Assign placeholder text
                placeholder="Search..."
                //Bind form value to values.query
                value={values.query}
                //onChange execute the handleInputChangeWithDebounce function
                onChange={(event) =>
                  handleInputChangeWithDebounce(event, handleChange)
                }
                //Add subtle border
                className="border border-1 border-secondary"
              />
              {/*Submit button with magnifying glass icon
              Set button appearance to dark blue border and text (variant="outline-primary")*/}
              <Button variant="outline-primary" type="submit">
                <i className="fas fa-search"></i>
              </Button>
            </InputGroup>
          </Form>
        )}
      </Formik>

      {/*Display loading spinner if loading state is true*/}
      {loading && <Spinner animation="border" />}

      {/*Display error message if an error exists*/}
      {error && <div className="alert alert-danger">{error}</div>}
    </Container>
  );
}

export default SearchApp;
