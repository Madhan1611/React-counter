import { useState } from "react";

function RandomNumberGenerator() {
  // null means no number has been generated yet
  const [number, setNumber] = useState(null);

  const handleGenerate = () => {
    // Random integer between 1 and 100 (inclusive)
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <section className="card">
      <h2>Random Number Generator</h2>

      {/* Conditional rendering: placeholder vs generated number */}
      {number === null ? (
        <p className="message muted">No number generated yet</p>
      ) : (
        <p className="value">{number}</p>
      )}

      <div className="button-row">
        <button className="btn btn-primary" onClick={handleGenerate}>
          Generate Random Number
        </button>
      </div>
    </section>
  );
}

export default RandomNumberGenerator;
