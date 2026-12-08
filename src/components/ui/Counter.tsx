"use client";

import { useRef } from "react";
import { commas } from "@/lib/biz-core";
import { prefersReducedMotion, useDesktopGSAP } from "@/lib/motion";

/**
 * Number that ticks up its last stretch once it scrolls into view (desktop): it starts near its value, never
 * at 0, so a half-counted number never reads as the real one on a call. Single digits just show. The final
 * value is in the HTML; phones just show it.
 */
export function Counter({ value, suffix = "", prefix = "", className }: { value: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useDesktopGSAP(
    ({ gsap, ScrollTrigger, whenIdle }, contextSafe) => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      return whenIdle(
        contextSafe(() => {
          if (value < 10) return;
          const obj = { v: Math.round(value * 0.86) };
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () =>
              gsap.to(obj, {
                v: value,
                duration: 1.6,
                ease: "expo.out",
                onUpdate: () => {
                  el.textContent = `${prefix}${Math.round(obj.v).toLocaleString("en-US")}${suffix}`;
                },
              }),
          });
        }),
      );
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {prefix}
      {commas(value)}
      {suffix}
    </span>
  );
}
