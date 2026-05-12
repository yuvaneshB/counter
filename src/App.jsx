import React, { useState, useEffect } from "react";
import "./App.css";

function Counter({ value }) {
  return (
    <div className="counter-box">
      <h2>Current Count : {value}</h2>
    </div>
  );
}

function App() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "Counter";
  }, [count]);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    if (count > 0){
      setCount(count - 1);
    }
    
  };

  return (
    <div className="App">
      <h1>Counter</h1>
      <Counter value={count} />

      <div className="button-group">
        <button className="increase-btn" onClick={increaseCount}>
          Increase
        </button>
        <button className="decrease-btn" onClick={decreaseCount}>
          Decrease
        </button>
      </div>
    </div>
  );
}

export default App;