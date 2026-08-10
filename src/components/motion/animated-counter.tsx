"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  duration?: number; // Animation duration in milliseconds (default: 2000ms)
}

export function AnimatedCounter({
  value,
  duration = 2000,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState("0");
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    // Parse strings like "$500M+", "98.5%", or "10,000+" into prefix, target number, and suffix
    const match = value.match(/^([^0-9.]*)([0-9,.]+)(.*)$/);

    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix, rawNum, suffix] = match;
    const cleanNumStr = rawNum.replace(/,/g, "");
    const targetNum = parseFloat(cleanNumStr);

    if (isNaN(targetNum)) {
      setDisplayValue(value);
      return;
    }

    const hasCommas = rawNum.includes(",");
    const decimalPlaces = cleanNumStr.includes(".")
      ? cleanNumStr.split(".")[1].length
      : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          let startTimestamp: number | null = null;

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min(
              (timestamp - startTimestamp) / duration,
              1,
            );

            // Ease-out cubic animation formula for smooth deceleration
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = easeOutProgress * targetNum;

            let formattedNum = currentNum.toFixed(decimalPlaces);

            if (hasCommas) {
              const parts = formattedNum.split(".");
              parts[0] = Number(parts[0]).toLocaleString();
              formattedNum = parts.join(".");
            }

            setDisplayValue(`${prefix}${formattedNum}${suffix}`);

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              // Ensure final value matches original prop exactly
              setDisplayValue(value);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }, // Trigger when 20% of the stat is visible
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={elementRef}>{displayValue}</span>;
}
