"use client";

import { useSign } from "@/lib/currency";

// A price inside a sentence, with the sign for where the reader is, as on the price cards.
export function Money({ children }: { children: string }) {
  const sign = useSign();
  return <span className="money">{sign}{children}</span>;
}
