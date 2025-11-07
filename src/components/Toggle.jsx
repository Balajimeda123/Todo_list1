import React, { useState, useEffect } from "react";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <div style={{ padding: "40px" }}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "8px",
        }}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1>Dark Mode Toggle Example</h1>
      <p>This text color will change based on mode.</p>
    </div>
  );
};

export default App;
