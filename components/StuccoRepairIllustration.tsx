"use client";

import { useEffect, useId, useRef } from "react";

export function StuccoRepairIllustration() {
  const sketch = useRef<SVGSVGElement>(null);
  const maskId = useId();

  useEffect(() => {
    const element = sketch.current;
    if (!element || !("IntersectionObserver" in window)) return;
    element.dataset.repairState = "ready";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.repairState = "played";
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={sketch} aria-hidden="true" focusable="false" viewBox="0 0 200 120"
      className="pointer-events-none absolute right-0 top-0 h-24 w-40 text-[#923e2b] opacity-50 sm:right-4 sm:h-28 sm:w-48 lg:right-10"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <mask id={maskId}>
          <rect width="200" height="120" fill="white" stroke="none" />
          <rect className="stucco-repair-cover" x="36" y="34" width="115" height="53" rx="10" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M24 39Q74 30 155 37l-2 49Q89 92 25 86Z M26 42q4 18 1 41m126-42q3 19-2 40" opacity=".55" />
      <path d="m43 55 18 5 13-11 13 15 17-6 10 10 18-12 12 4m-57 4-4 10-11 5m42-11 7 10" mask={`url(#${maskId})`} />
      <path className="stucco-repair-finish" d="M42 54q41-10 104-4M39 67q46-8 106-5M46 78q49-7 91-4" opacity=".55" />
      <g className="stucco-repair-trowel">
        <path d="m77 60 34-27 35 22-69 5Zm10-3 44-4m-22-17 7-12 14 4m-6-2 7-12c3-4 9-1 8 3l-6 14" />
      </g>
    </svg>
  );
}
