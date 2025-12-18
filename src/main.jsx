import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";   // <- updated
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
