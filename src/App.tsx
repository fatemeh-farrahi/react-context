// App.tsx
import React from "react";
import { ThemeToggleButton } from "./themeToggleButton";
import "./theme.css";
export default function App() {
  return (
    <main>
      <h1>Theme Context</h1>
      <ThemeToggleButton /> {/* ✅ This works because App is inside ThemeProvider */}
    </main>
  );
}
