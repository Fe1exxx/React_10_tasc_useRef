import { useEffect, useState } from "react";

export default function UserProfile() {
  const [text, setText] = useState(() => {
    const saved = localStorage.getItem("key");
    return saved !== null ? saved : "";
  });

  useEffect(() => {
    localStorage.setItem("key", text);
  }, [text]);

  return (
    <div>
      <input
        type="text"
        placeholder="Введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}
