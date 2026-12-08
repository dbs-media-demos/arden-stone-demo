"use client";

import { useEffect, useId, useRef } from "react";

let io: IntersectionObserver | null = null;
const watch = (el: Element) => {
  if (!("IntersectionObserver" in window)) return el.setAttribute("data-stamped", "");
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-stamped", "");
        io!.unobserve(e.target);
      }
    },
    { threshold: 0.9 },
  );
  io.observe(el);
};

/**
 * The 12-month check stamp on a review: a bronze rubber stamp, pressed once when it comes into view
 * (CSS, `.stamp`). Its ink is a little uneven, like a real impression.
 */
export function Stamp({ title = "12-month check", note = "Passed · site visit", className }: { title?: string; note?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    watch(el);
    return () => io?.unobserve(el);
  }, []);
  return (
    <span ref={ref} className={`stamp ${className ?? ""}`}>
      <svg viewBox="0 0 160 56" role="img" aria-label={`${title} · ${note}`}>
        <defs>
          <filter id={`${id}-ink`} x="-4%" y="-8%" width="108%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.25 1.42" result="holes" />
            <feComposite in="SourceGraphic" in2="holes" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#${id}-ink)`} fill="currentColor" stroke="currentColor">
          <rect x="1.5" y="1.5" width="157" height="53" rx="5" fill="none" strokeWidth="2.4" />
          <rect x="6" y="6" width="148" height="44" rx="2.5" fill="none" strokeWidth="0.8" />
          <text x="80" y="27" textAnchor="middle" className="stamp-title" stroke="none">
            {title}
          </text>
          <path d="M30 37.5 l3.2 3.4 l6.4 -7" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="44" y="41.5" className="stamp-note" stroke="none">
            {note}
          </text>
        </g>
      </svg>
    </span>
  );
}
