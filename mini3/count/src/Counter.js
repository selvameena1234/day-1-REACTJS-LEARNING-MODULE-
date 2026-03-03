import React from "react";

import "./Counter.css"; // Optional: for styling

const Counter = () => {
  return (
    <div className="counter-container">
      <h1 className="counter-number">0</h1>
      <button className="counter-button">Increase</button>
    </div>
  );
};

export default Counter;