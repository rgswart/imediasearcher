// src/components/CompactFavourites.js //

// Imports //

import {
  Card,
  ListGroup,
  ListGroupItem,
  Button,
  Image,
  Row,
  Col,
} from "react-bootstrap";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite, clearAllFavourites } from "../store/favouritesSlice";
import {
  openClearConfirm,
  closeClearConfirm,
} from "../store/uivisibility/clearConfirmModalVisSlice";
import { openFavModal } from "../store/uivisibility/favouritesModalVisSlice";

//Import custom components
import ConfirmModal from "./ConfirmModal";

//Import helper functions
import { getCompactLabel } from "../utils/mediaMetadataUtils";

// Functionality //

//Function to render a compact modal of favourites media items
const CompactFavourites = () => {
  const dispatch = useDispatch();

  //Import favourites state from redux
  const favourites = useSelector((state) => state.favourites);

  //Track hovered star index for individual star hover effect
  const [hoveredIndex, setHoveredIndex] = useState(null);

  //Import showClearConfirm state from redux
  const showClearConfirm = useSelector(
    (state) => state.clearConfirmModalVis.showClearConfirm
  );

  //Function to handle clearing all favourites
  const handleClearAllClick = () => dispatch(openClearConfirm());
  const confirmClearAll = () => {
    dispatch(clearAllFavourites());
    dispatch(closeClearConfirm());
  };

  // Render section //

  //If no favourites display "No favourites yet."
  if (favourites.length === 0) {
    return <p>No favourites yet.</p>;
  }

  return (
    <>
      <Card
        //Assign a grey border with 25% transparency around the card
        className="border border-1 border-secondary border-opacity-75"
        //Set a max height for card elements and
        style={{ maxHeight: "80vh", overflowY: "auto" }}
      >
        <Card.Body>
          {/*Assign as flex container (d-flex)
          align items vertically centered (align-items-center)
          Bottom margin of size 3 (mb-3)*/}
          <div className="d-flex align-items-center mb-3">
            {/*Make text yellow (text-yellow)*/}
            <span className="text-warning me-2 ms-1">
              {/* Static filled star in header */}
              <i
                className="fas fa-star"
                //Set a text shadow and custom font size of 18px
                style={{ textShadow: "0px 1px 1px black", fontSize: "18px" }}
              />
            </span>
            {/*Remove the margin
            Show how many favourited items*/}
            <h5 className="m-0">Favourites: {favourites.length}</h5>
          </div>
          {/*Remove outer borders with variant="flush"
          Set width of list group to 100% of its container*/}
          <ListGroup variant="flush" style={{ width: "100%" }}>
            {/*Map out items in favourites*/}
            {favourites.map((fav, index) => (
              <ListGroupItem
                //Set unique key
                key={fav.trackId || index}
                className="d-flex align-items-center p-1"
              >
                <Image
                  src={fav.albumCover}
                  rounded
                  thumbnail
                  alt={fav.albumName}
                  //Set width and height of image
                  style={{
                    width: "45px",
                    height: "45px",
                    objectFit: "cover",
                    marginRight: "10px",
                  }}
                />
                <div
                  style={{
                    //Take up the remaining space in the flex container
                    flexGrow: 1,
                    fontSize: "0.9rem",
                    //Prevent text from wrapping to the next line
                    whiteSpace: "nowrap",
                    //Hide content that overflows
                    overflow: "hidden",
                    //When text overflows, append and ellipsis to the text
                    textOverflow: "ellipsis",
                  }}
                  // Get custom compact label
                >
                  {getCompactLabel(fav)}
                </div>
                <Button
                  //Set button as type link
                  variant="link"
                  className="p-0"
                  //
                  onClick={() => dispatch(removeFavourite(fav))}
                  aria-label="Remove from favourites"
                  style={{ color: "#6c757d", fontSize: "1.2rem" }}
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
            ))}
          </ListGroup>

          {/*Top margin of 3 (mt-3) and space child elements evenly (justify-content-around) */}
          <Row className="mt-3 justify-content-around">
            {/*Assign auto sizing for the column (xs="auto")*/}
            <Col xs="auto" className="mb-2">
              <Button
                //Make the button have dark blue text and border (variant="outline-primary")
                variant="outline-primary"
                //Make the button small (size="sm")
                size="sm"
                //Make text bold (fontWeight: 600)
                style={{ fontWeight: 600, fontSize: "16px" }}
                //When button is pressed, dispatch the openFavModal action (open the FullFavourites modal)
                onClick={() => dispatch(openFavModal())}
              >
                View All Favourites
              </Button>
            </Col>

            <Col xs="auto">
              <Button
                //Set button to have red text and border (variant="danger")
                variant="outline-danger"
                size="sm"
                style={{ fontWeight: 600, fontSize: "16px" }}
                //onClick execute the handleClearAllClick function
                onClick={handleClearAllClick}
              >
                Clear All
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/*Assign the confirm modal with custom message
      for clearing all favourites (to prevent accidental removal of favourites) */}
      <ConfirmModal
        //Bind modal visibility to showClearConfirm state
        show={showClearConfirm}
        //Assign onClose behavior to dispatch closeClearConfirm action
        onClose={() => dispatch(closeClearConfirm())}
        // Pass props //
        onConfirm={confirmClearAll}
        title="Confirm Clear All Favourites"
        message="Are you sure you want to remove all favourites?"
        confirmText="Clear All"
        confirmVariant="danger"
      />
    </>
  );
};

export default CompactFavourites;
