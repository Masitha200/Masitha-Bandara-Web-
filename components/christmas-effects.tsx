"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const CHRISTMAS_EFFECTS_ENABLED = true;
const CHRISTMAS_EFFECTS_END = Date.parse("2026-12-26T00:00:00+05:30");

export function ChristmasEffects() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const timeUntilEnd = CHRISTMAS_EFFECTS_END - Date.now();
    if (timeUntilEnd <= 0) return;

    const activateTimer = window.setTimeout(() => setActive(true), 0);
    const endTimer = window.setTimeout(
      () => setActive(false),
      timeUntilEnd,
    );

    return () => {
      window.clearTimeout(activateTimer);
      window.clearTimeout(endTimer);
    };
  }, [pathname]);

  if (
    !CHRISTMAS_EFFECTS_ENABLED ||
    !active ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  return (
    <div className="christmas-effects" aria-hidden="true">
      <div className="christmas-lights">
        {Array.from({ length: 12 }, (_, index) => (
          <span className="christmas-light" key={index} />
        ))}
      </div>
      {Array.from({ length: 10 }, (_, index) => (
        <span className="christmas-snowflake" key={index} />
      ))}
    </div>
  );
}
