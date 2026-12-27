import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/public-sans/wght.css";
import "@fontsource-variable/source-serif-4/opsz.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App page={document.body.dataset.page} />
  </React.StrictMode>
);
