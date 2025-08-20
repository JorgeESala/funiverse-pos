import { initThemeMode } from "flowbite-react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ThemeInit } from "../.flowbite-react/init";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <>
    <ThemeInit />
    <BrowserRouter>
      <div className="dark">
        <App />
      </div>
    </BrowserRouter>
  </>,
);

initThemeMode();
