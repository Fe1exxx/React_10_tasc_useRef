import { useState, useEffect } from "react";

export function Countdown({ initialSeconds }) {
  const [count, setCount] = useState(initialSeconds);

  useEffect(() => {
    if (count <= 0) return;

    const time = setInterval(() => {
      setCount(count - 1);
    }, 1000);

    return () => clearInterval(time);
  }, [count]);

  return <div> {count} секунд осталось</div>;
}

// Пример использования
export default function App() {
  return <Countdown initialSeconds={60} />;
}
