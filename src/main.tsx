import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import "./index.css";

if ("serviceWorker" in navigator) {
  const workerFile = import.meta.env.DEV ? "image-cache.ts" : "image-cache.js";
  void navigator.serviceWorker
    .register(`${import.meta.env.BASE_URL}${workerFile}`, { type: "module" })
    .catch(() => {
      // Images still load directly when browser storage or workers are unavailable.
    });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
