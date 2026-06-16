import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(15);

  function increaseValue() {
    setCount((prev) => {
      if (prev >= 20) return prev;
      return prev + 1;
    });
  }

  function decreaseValue() {
    setCount((prev) => {
      if (prev <= 0) return prev;
      return prev - 1;
    });
  }

  return (
    <div>
      <h1>Count : {count}</h1>

      <button style={{ marginRight: "10px" }} onClick={increaseValue}>
        Increase
      </button>
      <button onClick={decreaseValue}>Decrease</button>
    </div>
  );
}

export default App;
