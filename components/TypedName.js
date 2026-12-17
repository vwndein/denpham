"use client";

import { useEffect, useState } from "react";

export default function TypedName({ text }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let i = 0;
    let timer = setTimeout(function tick() {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, 90 + Math.random() * 70);
    }, 350);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className={`cursor${count >= text.length ? "" : " typing"}`} aria-hidden="true" />
    </span>
  );
}
