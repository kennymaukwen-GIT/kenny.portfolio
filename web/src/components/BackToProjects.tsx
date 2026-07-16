"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function BackToProjects() {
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
    <Link
      href="/"
      className="back"
      onClick={() => sessionStorage.setItem("goProjects", "1")}
    >
      ← BACK TO PORTFOLIO
    </Link>
  );
}
