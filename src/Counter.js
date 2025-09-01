// src/Counter.js
import React, { useState } from 'react';
import './Counter.css'; // Optional: for styling

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h2>🧮 Counter App</h2>
      <p className="count-display">Count: {count}</p>
      <div className="button-group">
        <button onClick={increment}>➕ Increment</button>
        <button onClick={decrement}>➖ Decrement</button>
        <button onClick={reset}>🔄 Reset</button>
      </div>
    </div>
  );
}

export default Counter;