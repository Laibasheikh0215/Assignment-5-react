import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleToggle = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: isLoggedIn ? "green" : "red" }}>
        {isLoggedIn ? "Welcome back!" : "Please log in"}
      </h1>

      <button
        onClick={handleToggle}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          border: "2px solid #007bff",
          borderRadius: "5px",
          backgroundColor: "#fff",
          color: "#007bff",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default App;
