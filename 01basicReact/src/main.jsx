import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

const anotherElement = (
  <a href="https://github.com" target="_blanck">
    GitHub
  </a>
);
const newElement = createElement(
  "a",
  {
    href: "https://google.com",
    target: "_blanck",
  },
  "Click Here",
);

//createRoot(document.getElementById("root")).render(anotherElement);
//createRoot(document.getElementById("root")).render(newElement);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
