"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function WorkBack({
  slug,
  category,
}: {
  slug: string;
  category: string;
}) {
  const [fromPortfolio, setFromPortfolio] = useState(false);
  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    setFromPortfolio(from === "portfolio");
  }, []);

  if (fromPortfolio) {
    return (
      <Link href="/portfolio" className="back">
        ← BACK TO PORTFOLIO
      </Link>
    );
  }
  return (
    <Link href={`/work/${slug}`} className="back">
      ← BACK TO {category}
    </Link>
  );
}
