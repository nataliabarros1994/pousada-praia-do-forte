"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    function handle() {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const atual = window.scrollY;
      const pct = total > 0 ? Math.min(100, Math.max(0, (atual / total) * 100)) : 0;
      setProgresso(pct);
    }
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, []);

  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-transparent">
      <div
        className="h-full bg-brand-ocean transition-[width] duration-100"
        style={{ width: `${progresso}%` }}
        aria-hidden
      />
    </div>
  );
}
