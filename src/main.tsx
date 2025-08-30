import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./themeContext";
import App from "./App";
import "./theme.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
