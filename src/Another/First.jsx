import { useState, useEffect, useRef } from "react";

export default function App() {
  const state = useRef(null);

  useEffect(() => {
    state.current.focus();
  });

  return (
    <>
      <input type="text" ref={state} />
    </>
  );
}
