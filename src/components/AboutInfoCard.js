// src/components/AboutInfoCard.js //

// Imports //

//Import bootstrap components
import { Card, CloseButton } from "react-bootstrap";
//Import useState hook from react
import { useState } from "react";

// Functionality //

//Component to contain information display about website
const AboutInfoCard = () => {
  //Local state to control visibility of the component
  const [show, setShow] = useState(true);

  // Render section //

  //If show === false return null (don't display)
  if (!show) return null;

  return (
    //Set bootstrap margin of size 3
    //Set card position to relative
    <Card className="mb-3 position-relative">
      {/*Assign a close with aria-label set to "Close*/}
      <CloseButton
        //Assign aria label for screen readers
        aria-label="Close"
        //OnClick close the modal
        onClick={() => setShow(false)}
        //Set the position of the button as absolute to 10px from the right and top of the card
        style={{ position: "absolute", top: "10px", right: "10px", zIndex: 1 }}
      />
      <Card.Body>
        <Card.Title>About</Card.Title>
        {/*Set custom font size to 17*/}
        <Card.Text style={{ fontSize: 17 }}>
          {/*Set the text colour of the text to dark blue (text-primary)*/}
          <span style={{ fontSize: 18 }} className="text-primary">
            <strong>I Media Searcher</strong>
          </span>{" "}
          lets you search for media from the iTunes database and add items to
          your favourites list to help keep track of your favourite tracks,
          movies, Ebooks etc.
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default AboutInfoCard;
