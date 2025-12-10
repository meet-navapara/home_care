import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import 'leaflet/dist/leaflet.css';

import "./index.css";
import { BrowserRouter } from "react-router-dom";

import { Provider } from "react-redux";
import { store } from "./Redux/Store/Store";
import { setStore } from "./Utility/StoreRef/StoreRef.jsx";

// ReviewNotes:-  Move This block to App.jsx for Responsibility segregation

const root = ReactDOM.createRoot(document.getElementById("root"));
setStore(store);
root.render(
  <Provider store={store}>
    <BrowserRouter>
    
      <App />
    </BrowserRouter>
  </Provider>
);
