import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const root = document.createElement("div") as HTMLDivElement;
root.id = "_chrome-extension-for-dark-mode-lovers";
document.querySelector("#root")?.append(root);

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
