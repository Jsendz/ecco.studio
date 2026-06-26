"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 600, damping: 40 });
  const springY = useSpring(mouseY, { stiffness: 600, damping: 40 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const enter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setHovered(true);
      }
    };

    const leave = () => setHovered(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", enter);
    document.addEventListener("mouseout", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", enter);
      document.removeEventListener("mouseout", leave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Small dot */}
      <motion.div
        style={{ left: springX, top: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovered ? 0 : 1, opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed w-2 h-2 bg-foreground rounded-full pointer-events-none z-[9999]"
      />
      {/* Ring */}
      <motion.div
        style={{ left: springX, top: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovered ? 1.6 : 1,
          opacity: 1,
          backgroundColor: hovered ? "var(--foreground)" : "transparent",
        }}
        transition={{ duration: 0.2 }}
        className="fixed w-8 h-8 rounded-full border border-foreground pointer-events-none z-[9999] mix-blend-difference"
      />
    </>
  );
}
