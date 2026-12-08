"use client";

import { useEffect, useState } from "react";

// Compute the year on the client so it never appears as an unstable value
// during server pre-rendering (which blocks the static build).
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? " "}</>;
}
