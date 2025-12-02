// src/components/SearchResults.js //

// Imports //

import { Card, Button, Stack } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addFavourite } from "../store/favouritesSlice";
import { useState } from "react";

//Import custom components
import {
  getArtistLabel,
  getTitle,
  getMediaType,
} from "../utils/mediaMetadataUtils";

// Functionality //

//SearchResults component renders a list of media cards based on search results
const SearchResults = () => {
  const dispatch = useDispatch();

  //Import search results state from Redux
  const results = useSelector((state) => state.search.results);

  //Import favourites state from Redux
  const favourites = useSelector((state) => state.favourites);

  //Track hovered star index for individual star hover effect
  const [hoveredIndex, setHoveredIndex] = useState(null);

  //Check if a media result is already in the favourites list
  const isFavourite = (result) =>
    favourites.some(
      (fav) =>
        (fav.trackId && fav.trackId === result.trackId) ||
        (fav.collectionId && fav.collectionId === result.collectionId)
    );

  //Function to add media item to favourites when star icon is clicked
  const handleAddFavourite = (result) => {
    dispatch(addFavourite(result));
  };

  // Render section //
  return (
    <div>
      {/*Map over search results and render individual cards*/}
      {results.map((result, index) => {
        //Check if current item is already a favourite
        const favourited = isFavourite(result);

        //Set icon style (outline or fill) depending on hover/favourited state
        const iconClass =
          hoveredIndex === index || favourited ? "fas fa-star" : "far fa-star";

        //Use utility functions to format media label
        const artistLabel = getArtistLabel(result.mediaType);
        const titleText = getTitle(result);
        const mediaTypeLabel = getMediaType(result);

        return (
          <Card
            //Bind key to trackId (or if missing "index")
            key={result.trackId || index}
            //Set bootstrap bottom margin of size 4 (mb-4) and grey border
            className="mb-4 border border-1 border-secondary"
            //Assign card position as relative to parent
            style={{ position: "relative" }}
            //Set aria-label for screen readers
            aria-label={`${titleText}${
              result.artistName ? ` by ${result.artistName}` : ""
            }`}
          >
            <Card.Body>
              <Stack
                //Set a horizontal stack...
                direction="horizontal"
                //Set variable bottom margin
                //Set stack to flex container (d-flex)...
                //and horizontally (justify-content-between) and vertically (align-items-center) center child elements
                className="mb-sm-3 mb-0 d-flex justify-content-between align-items-center"
              >
                {/* Title/Album label */}

                <Card.Title
                  //Remove top margin (mt-0) and a bottom margin of size 1 (mb-1)
                  className="mt-0 mb-1"
                  //Assign conditional max width for title element
                  style={{
                    maxWidth: window.innerWidth < 576 ? "85%" : "50%",
                  }}
                >
                  {titleText}
                </Card.Title>

                {/* Media type label for larger screens */}

                <Card.Text
                  //label hidden at < sm (d-sm-block d-none)
                  className="d-sm-block d-none"
                  style={{
                    //Scaled right margin of 15%
                    marginRight: "15%",
                    //Heavy bold font
                    fontWeight: 700,
                    fontSize: 20,
                    color: "rgba(26, 107, 206, 1)",
                    //Thin grey text shadow
                    textShadow: "0.5px 0.5px 0.5px grey",
                  }}
                  //Custom label for mediaType
                >
                  <>
                    {mediaTypeLabel === "TV Show"
                      ? "TV Show/Series"
                      : mediaTypeLabel}
                  </>
                </Card.Text>
              </Stack>

              {/* Media type label for small screens */}

              <Card.Text
                //Label hidden at > sm (d-sm-none d-block)
                className="mb-sm-0 mb-1 mt-0 d-sm-none d-block"
                style={{
                  fontWeight: 700,
                  fontSize: 16,
                  color: "rgba(26, 89, 167, 1)",
                }}
              >
                ({mediaTypeLabel})
              </Card.Text>

              {/* Artist label */}

              <Stack direction="horizontal" gap={5} className="mb-1">
                {/*Display artist label and name if available*/}
                {artistLabel && (
                  <Card.Text className="m-0 p-0">
                    <span style={{ fontWeight: 500 }}>{artistLabel}:</span>{" "}
                    {result.artistName}
                  </Card.Text>
                )}

                {/*Display album name if media is a song*/}
                {result.mediaType === "song" && result.albumName && (
                  <Card.Text className="m-0 p-0">
                    <span style={{ fontWeight: 500 }}>Album: </span>
                    {result.albumName}
                  </Card.Text>
                )}
              </Stack>

              {/* Media cover image */}

              <img
                src={result.albumCover}
                alt={result.albumName}
                //Set custom max height of 150px
                style={{ maxHeight: 150 }}
              />

              {/* Release date information */}

              <Card.Text className="mt-1">
                Release Date:{" "}
                {new Date(result.releaseDate).toLocaleDateString()}
              </Card.Text>

              {/* Favourite star icon (add to favourites button) */}
              <Button
                //Assign button as link
                variant="link"
                //Set onClick to execute handleAddFavourite
                onClick={() => handleAddFavourite(result)}
                //Assign hoveredIndex state of "index" when star icon is hovered over
                onMouseEnter={() => setHoveredIndex(index)}
                //When star icon is not hovered over, assign hoveredIndex state of "null"
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  //Assign position of the button as absolute in relation to its parent
                  position: "absolute",
                  //Assign the position as 10px below and left of the parent
                  top: "10px",
                  right: "10px",
                  //Set custom font size of 1.5rem
                  fontSize: "1.5rem",
                  //Assign a cursor type of pointer onHover
                  cursor: "pointer",
                }}
                //Set text as yellow (text-warning)
                className="text-warning"
                //Set label for screen readers depending on favourite state
                aria-label={
                  favourited ? "Already in favourites" : "Add to favourites"
                }
              >
                <i className={iconClass} />
              </Button>
            </Card.Body>
          </Card>
        );
      })}
    </div>
  );
};

export default SearchResults;
