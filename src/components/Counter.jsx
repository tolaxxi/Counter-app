import { useState } from 'react';
import '../style.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((c) => c + 1);
  }

  function decrement() {
    setCount((c) => {
      return c > 0 ? c - 1 : c;
    });
  }

  return (
    <section className="container">
      <div>
        <h2 className="count">{count}</h2>
      </div>

      <div className="btn-container">
        <button onClick={increment} className="btn">
          +
        </button>
        <button onClick={decrement} className="btn">
          -
        </button>
      </div>
    </section>
  );
};
export default Counter;
