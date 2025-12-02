// src/routes/Navbar.js

// Imports //

//Import Bootstrap components
import { Navbar, Nav, Container, Stack, Button } from "react-bootstrap";
//Import React-Redux hooks
import { useDispatch, useSelector } from "react-redux";
//Import site logo
import webLogo from "../images/webLogo.png";
//Import Redux actions
import { openFavModal } from "../store/uivisibility/favouritesModalVisSlice.js";

// Functionality //

//Function to render the site navigation bar component
export default function NavbarComponent() {
  //Assign dispatch function
  const dispatch = useDispatch();

  //Import favourites state from redux
  const favourites = useSelector((state) => state.favourites);

  //Function to open favourites modal
  const handleOpenFavModal = () => dispatch(openFavModal());

  // Render section //

  return (
    <div>
      {/*Black navbar (bg="dark") with horizontal padding of size 3 (px-3)*/}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
        {/*Set full width container (fluid)*/}
        <Container fluid>
          {/*Use horizontal stack to align logo on the left and button on the right*/}
          <Stack
            direction="horizontal"
            //Assign as flex container (d-flex)
            //Vertically align children elements (align-items-center)
            //Set stack to full width of parent (w-100)
            className="d-flex align-items-center w-100"
          >
            <Navbar.Brand
              //Reload the webpage when clicked
              onClick={() => (window.location.href = "/")}
              //Provide a pointer style to the cursor when hovered over
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/*Stack logo and heading horizontally with gap of 2*/}
              <Stack direction="horizontal" gap={2}>
                <img
                  src={webLogo}
                  alt="My todo logo"
                  //Set image to 50px width and height
                  style={{
                    width: 50,
                    height: 50,
                    //Assign a right size margin of size 13px
                    marginRight: 13,
                    //Prevents user from selecting the image
                    userSelect: "none",
                  }}
                />
                {/* Title for medium to large screens only */}
                <h2
                  //Assign a text shadow of 1px from 3 angles (colour black)
                  style={{ textShadow: "1px 1px 1px black" }}
                  //Make element visible only at >sm size (d-none d-sm-block)
                  //Remove padding and margins (m-0) (p-0)
                  className="d-none d-sm-block m-0 p-0"
                >
                  I Media Searcher
                </h2>
                {/* Shorter title for small screens only */}
                <h2
                  style={{ textShadow: "1px 1px 1px black" }}
                  //Make element visible only at < sm size (d-block d-sm-none)
                  className="d-block d-sm-none p-0 m-0"
                >
                  IM Searcher
                </h2>
              </Stack>
            </Navbar.Brand>

            {/*Favourites list button only shown on small screens (d-xl-none)
            and only when there are favourites
            Assign left margin that scales automatically (ms-auto)*/}
            <Nav className="ms-auto d-block d-xl-none">
              {favourites.length > 0 && (
                <Nav.Link
                  //When user clicks link, execute the handleOpenFavModal function
                  onClick={handleOpenFavModal}
                  //Set link to have a pointer cursor
                  style={{ cursor: "pointer" }}
                >
                  <Button
                    //Set button style to yellow text with yellow border (outline-warning)
                    variant="outline-warning"
                    //Make button bootstrap size small (size="sm")
                    size="sm"
                  >
                    <Stack direction="horizontal" gap={2}>
                      {/*Star icon*/}
                      <i
                        className="fas fa-star m-0 p-0"
                        style={{ fontSize: 16 }}
                      ></i>
                      <p
                        className="m-0 p-0"
                        //Set custom font size and make text bold
                        style={{ fontSize: 22, fontWeight: 600 }}
                      >
                        List
                      </p>
                    </Stack>
                  </Button>
                </Nav.Link>
              )}
            </Nav>
          </Stack>
        </Container>
      </Navbar>
    </div>
  );
}
