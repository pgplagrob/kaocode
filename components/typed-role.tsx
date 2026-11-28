"use client";

import { useEffect, useState } from "react";

const title = "Full-Stack Web Developer";

export function TypedRole() {
  const [length, setLength] = useState(0);
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => setLength(current => {
        if (current >= title.length) {
          clearInterval(interval);
          return current;
        }
        return current + 1;
      }), 55);
    }, 520);
    return () => { clearTimeout(start); clearInterval(interval); };
  }, []);
  return <p className="hero-role"><span>{title.slice(0, length)}</span><b aria-hidden="true" /></p>;
}
