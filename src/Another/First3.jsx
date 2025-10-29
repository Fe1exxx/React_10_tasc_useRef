import { useState, useEffect } from "react";

export default function App() {
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const updateSize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };

    updateSize(); // ← Первый вызов: при монтировании
    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <>
      <h1>Ширина: {width}</h1>
      <h1>Высота: {height}</h1>
    </>
  );
}
