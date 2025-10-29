import { useState, useEffect } from "react";

export default function SearchBox() {
  const [text, setText] = useState("");

  let timeoutId;

  useEffect(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      console.log("Ищем:", text);
    }, 500);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [text]);

  return (
    <div>
      <input
        type="text"
        placeholder="Введите запрос..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <h3>Вы ввели: {text}</h3>
    </div>
  );
}
