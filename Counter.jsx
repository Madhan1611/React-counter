import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    // Never go below zero
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <section className="card">
      <h2>Counter</h2>

      <p className="value">{count}</p>

      {/* Conditional rendering: only shown when count is zero */}
      {count === 0 && <p className="message warning">Minimum limit reached</p>}

      <div className="button-row">
        <button className="btn btn-primary" onClick={handleIncrement}>
          Increment
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleDecrement}
          disabled={count === 0}
        >
          Decrement
        </button>
        <button className="btn btn-ghost" onClick={handleReset}>
          Reset
        </button>
      </div>
    </section>
  );
}

export default Counter;
