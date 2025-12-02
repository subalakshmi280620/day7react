import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Counter Value: {count}</h2>
      <button onClick={increase}>Increase</button>
    </div>
  );
}

export default Counter;
