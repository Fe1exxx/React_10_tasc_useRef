import { useEffect, useState } from "react";

export default function MyApp() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count]);

  return (
    <div>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Добавить
      </button>
      <h1>{count}</h1>
    </div>
  );
}
