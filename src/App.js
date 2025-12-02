// src/App.js //

// Imports //

//Import custom css style sheet
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router";

// Import custom components
import Navbar from "./routes/Navbar.js";
import IMediaSearchHomePage from "./routes/IMediaSearchHomePage.js";
import DisclaimerAlert from "./components/DisclaimerAlert.js";

// Functionality //

function App() {
  // Render section //

  return (
    <Router>
      {/*Render navbar across all components*/}
      {<Navbar />}
      <Routes>
        {/*Create route to IMediaSearchHomePage*/}
        <Route path="/" element={<IMediaSearchHomePage />} />
      </Routes>
      <DisclaimerAlert></DisclaimerAlert>
    </Router>
  );
}

export default App;
