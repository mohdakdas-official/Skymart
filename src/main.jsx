import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "./theme/ThemeProvider.jsx";
import App from "./App.jsx";
import { StrictMode } from "react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
