// src/components/FullFavourites.js //

// Imports //

import {
  ListGroup,
  Card,
  ListGroupItem,
  Button,
  Image,
  Stack,
  Modal,
} from "react-bootstrap";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite, clearAllFavourites } from "../store/favouritesSlice";
import {
  openClearConfirm,
  closeClearConfirm,
} from "../store/uivisibility/clearConfirmModalVisSlice";
import { closeFavModal } from "../store/uivisibility/favouritesModalVisSlice";

//Import custom components
import ConfirmModal from "./ConfirmModal";

//Import helper functions
import {
  getArtistLabel,
  getTitle,
  getMediaType,
} from "../utils/mediaMetadataUtils";

// Functionality //

//Function to render the full favourites list inside a modal
const FullFavourites = () => {
  const dispatch = useDispatch();

  //Import favourites state from Redux
  const favourites = useSelector((state) => state.favourites);

  //Track hovered star index for individual star hover effect
  const [hoveredIndex, setHoveredIndex] = useState(null);

  //Import modal visibility state for clear confirmation
  const showClearConfirm = useSelector(
    (state) => state.clearConfirmModalVis.showClearConfirm
  );

  //Close the favourites modal if there are no favourites
  useEffect(() => {
    if (favourites.length === 0) {
      dispatch(closeFavModal());
    }
  }, [favourites.length, dispatch]);

  //Function to open "Clear All" confirmation modal
  const handleClearAllClick = () => dispatch(openClearConfirm());

  //Function to confirm clearing all favourites
  const confirmClearAll = () => {
    dispatch(clearAllFavourites());
    dispatch(closeClearConfirm());
  };

  // Render section //

  //If favourites list is empty, show fallback message
  if (favourites.length === 0) {
    return <p>You have no favourites saved.</p>;
  }

  return (
    <>
      {/*Assign a closeButton to the modal
      Set a bottom margin of bootstrap size 3 (mb-3)*/}
      <Modal.Header closeButton className="mb-3">
        {/*Assign as flex container (d-flex)
        Space children to apposing horizontal margins (justify-content-between)
        vertically center child elements (align-items-center)
        Set modal title to 100% width of the parent*/}
        <div className="d-flex justify-content-between align-items-center w-100">
          <Modal.Title>Your Favourites</Modal.Title>
          <Button
            //Set the button to red text and border (variant="outline-danger")
            variant="outline-danger"
            //Set button size to medium (size="md")
            size="md"
            //Make the text bold and set a custom font size
            style={{ fontWeight: 600, fontSize: "16px" }}
            //onClick execute the handleClearAllClick
            onClick={handleClearAllClick}
            //Assign a auto scaling left margin (ms-auto)
            //Assign a margin of the right of size 4 (me-4)
            className="ms-auto me-4"
          >
            Clear All
          </Button>
        </div>
      </Modal.Header>

      <ListGroup
        //Remove the borders (variant="flush")
        variant="flush"
        //Set max height to 70 of the viewport height
        //Set vertical overflow behavior to "auto"
        style={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        {/*Loop through each favourite item*/}
        {favourites.map((fav, index) => {
          //Get correct labels using helper functions
          const artistLabel = getArtistLabel(fav.mediaType);
          const titleText = getTitle(fav);
          const mediaTypeLabel = getMediaType(fav);

          return (
            <Modal.Body key={fav.trackId}>
              <Card
                //Assign a grey border with 25% transparency around the card
                className="border border-1 border-secondary border-opacity-75"
                //Set relative position
                style={{ position: "relative" }}
              >
                {/* Title Label */}

                <ListGroupItem>
                  {/*Stack title and media type label horizontally*/}
                  <Stack
                    direction="horizontal"
                    //Assign responsive margins, flex containers (d-flex), Vertically center elements (align-items-center)
                    //Space child elements evenly (justify-content-between)
                    className="mb-md-3 mb-0 d-flex justify-content-between align-items-center"
                  >
                    <Card.Title
                      //Remove top margin (mt-0) and assign a bottom margin of size 1 (mb-1)
                      className="mt-0 mb-1"
                      //Assign responsive maxWidth to title element
                      style={{
                        maxWidth: window.innerWidth < 576 ? "85%" : "50%",
                      }}
                    >
                      {titleText}
                    </Card.Title>

                    {/* Media type Label}

                    {/*Responsive label hidden on screen sizes < sm (d-sm-block d-none)*/}
                    <Card.Text
                      className="d-md-block d-none"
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
                      {mediaTypeLabel === "TV Show"
                        ? "TV Show/Series"
                        : mediaTypeLabel}
                    </Card.Text>
                  </Stack>

                  {/*Responsive label hidden on screen > sm*/}
                  <Card.Text
                    className="mb-sm-0 mb-1 mt-0 d-md-none d-block"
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
                    {/*Show artist label and name if present*/}
                    {artistLabel && (
                      <Card.Text className="m-0 p-0">
                        <span style={{ fontWeight: 500 }}>{artistLabel}:</span>{" "}
                        {fav.artistName}
                      </Card.Text>
                    )}

                    {/* Show album info if media type is song */}

                    {fav.mediaType === "song" && fav.albumName && (
                      <Card.Text className="m-0 p-0">
                        <span style={{ fontWeight: 500 }}>Album: </span>
                        {fav.albumName}
                      </Card.Text>
                    )}
                  </Stack>

                  {/* Album artwork */}

                  <Image
                    src={fav.albumCover}
                    alt={fav.albumName}
                    //Responsive image
                    fluid
                    //Set image maximum height at 150px
                    style={{
                      maxHeight: "150px",
                    }}
                  />

                  {/* Display formatted release date */}

                  <p className="mt-1">
                    Release Date:{" "}
                    {new Date(fav.releaseDate).toLocaleDateString()}
                  </p>

                  {/*Button to remove from favourites (star icon)*/}
                  <Button
                    //Assign button as link
                    variant="link"
                    //onClick execute a removeFavourite dispatch action with argument (fav)
                    onClick={() => dispatch(removeFavourite(fav))}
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
                    //Set aria label for screen readers
                    aria-label="Remove from favourites"
                  >
                    <i
                      //Set conditional outlined or filled star icon if hovered over or not
                      className={
                        hoveredIndex === index ? "far fa-star" : "fas fa-star"
                      }
                      //Assign hoveredIndex state of "index" when star icon is hovered over
                      onMouseEnter={() => setHoveredIndex(index)}
                      //When star icon is not hovered over, assign hoveredIndex state of "null"
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                  </Button>
                </ListGroupItem>
              </Card>
            </Modal.Body>
          );
        })}
      </ListGroup>

      {/*Assign the confirm modal with custom message
      for clearing all favourites (to prevent accidental removal of favourites) */}
      <ConfirmModal
        //Bind visibility to showClearConfirm Redux state
        show={showClearConfirm}
        //OnClose execute a closeClearConfirm dispatch action (close the confirm modal)
        onClose={() => dispatch(closeClearConfirm())}
        //Pass confirmClearAll function as prop "onConfirm"
        onConfirm={confirmClearAll}
        // Pass props //
        title="Confirm Clear All Favourites"
        message="Are you sure you want to remove all favourites?"
        confirmText="Clear All"
        confirmVariant="danger"
      />
    </>
  );
};
export default FullFavourites;
