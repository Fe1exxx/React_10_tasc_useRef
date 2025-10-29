import { useEffect } from "react";

export default function MountLogger() {
  useEffect(() => {
    console.log("Компонент MountLogger смонтирован!");

    return () => {
      console.log("Компонент MountLogger размонтирован!");
    };
  }, []); // Пустой массив зависимостей = эффект сработает только при монтировании

  return <div>Привет из MountLogger!</div>;
}
