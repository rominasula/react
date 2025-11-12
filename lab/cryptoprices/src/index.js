import { StrictMode } from "react";
import ReactDOM from "react-dom/client"; 
import App from "./App";
import { BrowserRouter as Router } from "react-router-dom";

// Get the root element from the DOM
const rootElement = document.getElementById("root");

// Create a root for React 18
const root = ReactDOM.createRoot(rootElement);

// Render the app
root.render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);
