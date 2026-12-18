import Counter from "./components/Counter";
import RandomNumberGenerator from "./components/RandomNumberGenerator";

function App() {
  return (
    <main className="app">
      <h1 className="app-title">State Practice</h1>

      <Counter />

      <hr className="divider" />

      <RandomNumberGenerator />
    </main>
  );
}

export default App;
