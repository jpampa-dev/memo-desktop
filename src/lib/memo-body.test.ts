import { describe, expect, it } from "vitest";
import { approach, outline, POSES, type Pose } from "./memo-body";

const points = (pose: Pose, loud = 0) =>
  [...outline(pose, 0, loud).matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
const top = (pose: Pose, side: "left" | "right", loud = 0) =>
  Math.min(
    ...points(pose, loud)
      .filter(([x]) => (side === "left" ? x < 80 : x > 80))
      .map(([, y]) => y),
  );

describe("Memo's body", () => {
  it("is one closed outline", () => {
    expect(outline(POSES.calm, 0, 0)).toMatch(/^M.*Z$/);
    expect(points(POSES.calm)).toHaveLength(96);
  });

  it("flattens when asleep", () => {
    expect(top(POSES.asleep, "left")).toBeGreaterThan(top(POSES.calm, "left") + 15);
  });

  it("raises both ears to listen and only one to doubt", () => {
    expect(top(POSES.listen, "left")).toBeLessThan(top(POSES.calm, "left"));
    expect(top(POSES.listen, "right")).toBeLessThan(top(POSES.calm, "right"));
    expect(top(POSES.doubt, "right")).toBeLessThan(top(POSES.doubt, "left") - 10);
  });

  it("grows with the volume of the voice", () => {
    expect(top(POSES.listen, "left", 1)).toBeLessThan(top(POSES.listen, "left", 0) - 5);
  });

  it("moves towards a pose without overshooting", () => {
    const next = approach(POSES.asleep, POSES.calm, 0.05);
    expect(next.height).toBeGreaterThan(POSES.asleep.height);
    expect(next.height).toBeLessThan(POSES.calm.height);
    expect(approach(POSES.asleep, POSES.calm, 60).height).toBeCloseTo(POSES.calm.height);
  });
});
