import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { initLocale } from "./utils/locale";
import { applySavedSkin } from "./utils/skins";

// The remembered skin before anything is drawn (no flash of the default look).
applySavedSkin();

// Prevent the browser from handling dropped files (navigating to them)
// Tauri's native onDragDropEvent still fires independently
document.addEventListener("dragover", (e) => e.preventDefault());
document.addEventListener("drop", (e) => e.preventDefault());

// Dates follow the OS region (e.g. 24-hour time in Sweden); look it up first.
initLocale().finally(() =>
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  ),
);
