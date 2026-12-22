/** Memo is a single living outline: the ears grow out of the body instead of being separate parts. */
export interface Pose {
  left: number;
  right: number;
  width: number;
  height: number;
  speed: number;
}

export type Mood = "asleep" | "calm" | "happy" | "listen" | "doubt" | "worry";

export const POSES: Record<Mood, Pose> = {
  asleep: { left: 2, right: 2, width: 52, height: 35, speed: 0.5 },
  calm: { left: 12, right: 12, width: 48, height: 45, speed: 1 },
  happy: { left: 19, right: 19, width: 50, height: 45, speed: 1.8 },
  listen: { left: 27, right: 27, width: 46, height: 45, speed: 1.3 },
  doubt: { left: 3, right: 25, width: 48, height: 45, speed: 1 },
  worry: { left: 3, right: 3, width: 46, height: 41, speed: 2.4 },
};

export const GROUND = 136;
const POINTS = 96;
const bump = (angle: number, centre: number) => Math.exp(-((angle - centre) ** 2) / 0.05);

/** SVG path for a 160×150 box. `loud` (0 to 1) is the volume of the voice being heard. */
export function outline(pose: Pose, phase: number, loud: number): string {
  let path = "";
  for (let i = 0; i < POINTS; i++) {
    const angle = (i / POINTS) * Math.PI * 2 - Math.PI * 1.5;
    const wave =
      1 +
      loud * 0.07 +
      (0.022 + loud * 0.03) * Math.sin(3 * angle + phase) +
      0.018 * Math.sin(2 * angle - 1.3 * phase);
    const ear = (pose.left + loud * 14) * bump(angle, -2.18) + (pose.right + loud * 14) * bump(angle, -0.96);
    const x = 80 + Math.cos(angle) * (pose.width * wave + ear);
    const y = GROUND - pose.height + Math.sin(angle) * (pose.height * wave + ear);
    path += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${path}Z`;
}

/** Eases one pose into another; frame-rate independent and never past the target. */
export function approach(from: Pose, to: Pose, seconds: number): Pose {
  const step = 1 - Math.exp(-seconds * 11);
  const mix = (a: number, b: number) => a + (b - a) * step;
  return {
    left: mix(from.left, to.left),
    right: mix(from.right, to.right),
    width: mix(from.width, to.width),
    height: mix(from.height, to.height),
    speed: mix(from.speed, to.speed),
  };
}
