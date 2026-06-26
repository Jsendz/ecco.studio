"use client";
import { useRef } from "react";

interface MarqueeProps {
  items: string[];
  separator?: string;
  className?: string;
  itemClassName?: string;
  speed?: "slow" | "normal" | "fast";
}

const speedMap = { slow: "40s", normal: "28s", fast: "16s" };

export function Marquee({
  items,
  separator = "/",
  className = "",
  itemClassName = "",
  speed = "normal",
}: MarqueeProps) {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex whitespace-nowrap"
        style={{ animation: `marquee ${speedMap[speed]} linear infinite` }}
      >
        {doubled.map((item, i) => (
          <span key={i} className={`inline-flex items-center gap-6 px-4 ${itemClassName}`}>
            <span>{item}</span>
            <span className="opacity-40 text-sm">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
