// src/routes/IMediaSearchHomePage.js //

// Imports //

//Import Bootstrap components
import { Container, Row, Col, Modal } from "react-bootstrap";
//Import React-Redux hooks
import { useSelector, useDispatch } from "react-redux";

//Import custom components
import SearchBar from "../components/SearchBar";
import SearchResults from "../components/SearchResults";
import AboutInfoCard from "../components/AboutInfoCard";
import CompactFavourites from "../components/CompactFavourites";
import FullFavourites from "../components/FullFavourites";
import { closeFavModal } from "../store/uivisibility/favouritesModalVisSlice";

// Functionality //

//Function to render the main homepage layout
const IMediaSearchHomePage = () => {
  //Assign dispatch function
  const dispatch = useDispatch();

  //Import Redux states
  const showFavModal = useSelector(
    (state) => state.favouritesModalVis.showFavModal
  );

  const showClearConfirm = useSelector(
    (state) => state.clearConfirmModalVis.showClearConfirm
  );

  //Function to close the favourites modal
  const handleCloseFavModal = () => dispatch(closeFavModal());

  // Render section //

  return (
    <>
      {/*Assign a full width container (fluid)*/}
      <Container fluid>
        {/*Main page heading with top margin of 5 (mt-5)...
         top padding of size 4 (pt-4) and horizontally centered text (text-center*/}
        <h2 className="mt-5 pt-4 text-center">
          Search for all your favourite content on the iTunes store...
        </h2>

        {/* AboutInfoCard */}

        <Row>
          {/*Left hand column displays aboutInfo component to describe the apps purpose and functionality.*/}
          <Col
            //On screen xl and larger occupy 3/12 horizontal grid space
            xl={3}
            //Visible only on screen size xl and larger (d-none d-xl-block)
            className="d-none d-xl-block mt-5"
            //Set heigh of component to full viewport height
            style={{ height: "100vh" }}
          >
            <div
              //Apply horizontal padding of size 4 (px-4)
              className="px-4"
            >
              <AboutInfoCard />
            </div>
          </Col>

          {/* SearchBar and SearchResults */}

          {/*Center column displays Search bar and search results*/}
          <Col xl={6}>
            <SearchBar />
            <SearchResults />
          </Col>

          {/* CompactFavourites */}

          {/*Right column displays the  CompactFavourites component*/}
          <Col
            xl={3}
            className="d-none d-xl-block mt-5"
            //Set position relative to allow for absolute positioning of child elements in relation
            style={{ position: "relative" }}
          >
            <div
              className="px-4"
              //Set CompactFavourites component to sticky so it stays fixed at a position...
              //(top of the viewport) while scrolling, but relative to the parent container
              style={{ position: "sticky", top: "30px" }}
            >
              <CompactFavourites />
            </div>
          </Col>
        </Row>
      </Container>

      {/* FullFavourites */}

      {/*Modal to display full list of favourites*/}
      <Modal
        //Set size of modal as bootstrap large (size="lg")
        size="lg"
        //Bind modal visibility to showFavModal state
        show={showFavModal}
        //onHide, execute the handleCloseFavModal
        onHide={handleCloseFavModal}
        //Vertically and horizontally center the modal
        centered
        //Assign conditional className for controlling styling
        //(dim & blur non focussed elements)
        className={showClearConfirm ? "modal-content-dimmed" : ""}
      >
        <FullFavourites />
      </Modal>
    </>
  );
};

export default IMediaSearchHomePage;
