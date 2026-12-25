import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./css/variables.css";
import "./css/base.css";
import "./css/landing.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
