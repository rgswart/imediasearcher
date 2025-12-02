// index.js //

// Imports //

//Import bootstrap stylesheet
import "bootstrap/dist/css/bootstrap.min.css";
//Import custom css style sheet
import "./index.css";
//Import React and other dependency components
import React from "react";
import { Provider } from "react-redux";
import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
//Import custom components
import App from "./App";
import store from "./store/store.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/*Wrap App component in provider and provide redux state via store*/}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
reportWebVitals();
