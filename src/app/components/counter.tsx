"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <section>
      <h2>Client Component Counter</h2>

      <h3>Count: {count}</h3>

      <button
        onClick={() =>
          setCount((previous) => previous + 1)
        }
      >
        Increase
      </button>

      <button
        onClick={() =>
          setCount((previous) => Math.max(0, previous - 1))
        }
      >
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </section>
  );
}
