import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

console.log("[main] mounting app...");
const rootEl = document.getElementById("root");
if (!rootEl) {
  console.error("[main] no #root element found");
} else {
  try {
    createRoot(rootEl).render(<App />);
    console.log("[main] app mounted");
  } catch (err) {
    console.error("[main] render error:", err);
    throw err;
  }
}
