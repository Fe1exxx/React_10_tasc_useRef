import { useEffect, useState } from "react";

export default function UserProfile() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Загрузка...");

    setTimeout(() => {
      console.log('"Алексей"');
    }, 1500);
  }, []);

  return <div></div>;
}
