import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{count}</h1>
      <div>
        <button onClick={() => setCount(count - 1)} style={{ marginRight: "10px" }}>
          -
        </button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setCount(0)}>Zerar</button>
      </div>
    </div>
  );
};

export default Counter;