"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const offsets = {
  up: { y: 24, x: 0, scale: 1 },
  down: { y: -24, x: 0, scale: 1 },
  left: { y: 0, x: 24, scale: 1 },
  right: { y: 0, x: -24, scale: 1 },
  scale: { y: 12, x: 0, scale: 0.94 },
} as const;

type Direction = keyof typeof offsets;

export function Reveal({ children, delay = 0, duration = 0.6, direction = "up", className }: {
  children: ReactNode; delay?: number; duration?: number; direction?: Direction; className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const offset = offsets[direction];
  return (
    <m.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -60px 0px" }}
      transition={{ duration, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >{children}</m.div>
  );
}
