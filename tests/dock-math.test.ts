import { describe, expect, it } from "vitest";
import { magnify } from "../src/components/layout/dock-math";

const items = [0, 60, 120, 180, 240].map((center) => ({ center, width: 56 }));

describe("lupa do dock", () => {
  it("sem mouse fica tudo no lugar", () => {
    const r = magnify(items, null);
    expect(r.grow).toBeCloseTo(0);
    for (const i of r.items) { expect(i.scale).toBeCloseTo(1); expect(i.shift).toBeCloseTo(0); }
  });
  it("o ícone sob o mouse cresce mais e os vizinhos se afastam sem se sobrepor", () => {
    const r = magnify(items, 120);
    expect(r.items[2].scale).toBeCloseTo(1.7);
    expect(r.items[1].scale).toBeLessThan(r.items[2].scale);
    expect(r.items[2].shift).toBeCloseTo(0);
    for (let i = 1; i < items.length; i++) {
      const left = items[i - 1].center + r.items[i - 1].shift + (56 * r.items[i - 1].scale) / 2;
      const right = items[i].center + r.items[i].shift - (56 * r.items[i].scale) / 2;
      expect(right - left).toBeCloseTo(4);
    }
  });
});
