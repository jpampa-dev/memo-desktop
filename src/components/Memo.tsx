"use client";

import { useEffect, useRef, type RefObject } from "react";
import { approach, GROUND, outline, POSES, type Mood } from "@/lib/memo-body";

// The server draws the sleeping pose, so Memo is there before any script runs.
const RESTING = outline(POSES.asleep, 0, 0);

/** Memo's drawing. Per-frame work writes to the SVG directly, so React only renders mood changes. */
export function Memo({ mood, level }: { mood: Mood; level: RefObject<number> }) {
  const svg = useRef<SVGSVGElement>(null);
  const pose = useRef(POSES.asleep);
  const loud = useRef(0);
  const phase = useRef(0);

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const shapes = root.querySelectorAll<SVGPathElement>("[data-shape]");
    const warm = root.querySelector("[data-warm]");
    const cool = root.querySelector("[data-cool]");
    const face = root.querySelector("[data-face]");
    const draw = () => {
      const { height } = pose.current;
      const t = phase.current;
      const centre = GROUND - height;
      const path = outline(pose.current, t, loud.current);
      shapes.forEach((shape) => shape.setAttribute("d", path));
      warm?.setAttribute("transform", `translate(${80 + 20 * Math.cos(t * 0.6)} ${centre + height * 0.5 + 7 * Math.sin(t * 0.8)})`);
      cool?.setAttribute("transform", `translate(${80 - 24 * Math.cos(t * 0.45)} ${centre - height * 0.45})`);
      face?.setAttribute("transform", `translate(0 ${centre - 86})`);
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pose.current = POSES[mood];
      draw();
      return;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = Math.min(50, now - last) / 1000;
      last = now;
      pose.current = approach(pose.current, POSES[mood], seconds);
      loud.current += (level.current - loud.current) * (1 - Math.exp(-seconds * (level.current > loud.current ? 22 : 7)));
      phase.current += seconds * (1.5 * pose.current.speed + loud.current * 7);
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mood, level]);

  return (
    <svg ref={svg} className="memo-svg" data-mood={mood} viewBox="0 0 160 150" aria-hidden="true">
      <defs>
        <linearGradient id="memo-skin" x1=".3" y1="0" x2=".65" y2="1">
          <stop stopColor="#cdbcff" />
          <stop offset=".5" stopColor="#957bfb" />
          <stop offset="1" stopColor="#6246ea" />
        </linearGradient>
        <clipPath id="memo-clip">
          <path data-shape="" d={RESTING} />
        </clipPath>
        <filter id="memo-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <filter id="memo-rim" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.6" />
        </filter>
      </defs>
      <ellipse className="memo-shadow" cx="80" cy="146" rx="34" ry="4" filter="url(#memo-rim)" />
      <g className="memo-body">
        <path data-shape="" d={RESTING} fill="url(#memo-skin)" />
        <g clipPath="url(#memo-clip)">
          <circle data-warm="" r="25" fill="#ffab8f" opacity=".85" filter="url(#memo-glow)" />
          <circle data-cool="" r="17" fill="#6fdcf2" opacity=".75" filter="url(#memo-glow)" />
          <path data-shape="" d={RESTING} fill="none" stroke="#fff" strokeWidth="9" opacity=".85" filter="url(#memo-rim)" />
        </g>
        <path data-shape="" d={RESTING} fill="none" stroke="#fff" strokeWidth="1.2" opacity=".9" />
        <g data-face="">
          <g className="eyes-open" fill="#1d1147">
            <rect className="eye" x="60" y="74" width="10" height="21" rx="5" />
            <rect className="eye eye-right" x="90" y="74" width="10" height="21" rx="5" />
          </g>
          <g fill="none" stroke="#1d1147" strokeWidth="5" strokeLinecap="round">
            <path className="eyes-closed" d="M57 87C61 92 69 92 73 87M87 87C91 92 99 92 103 87" />
            <path className="eyes-smile" d="M57 88C60 78 70 78 73 88M87 88C90 78 100 78 103 88" />
          </g>
        </g>
      </g>
    </svg>
  );
}
