import React, { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>
        Current Mode: {darkMode ? "Dark Mode" : "Light Mode"}
      </h1>

      <button onClick={toggleMode}>
        Switch Mode
      </button>
    </div>
  );
}

export default App;