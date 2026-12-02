/** Lupa do dock (como no macOS): quanto cada ícone cresce e para onde desliza, dado o mouse em `x`. */
export function magnify(items: { center: number; width: number }[], x: number | null, max = 1.7, range = 140) {
  const scales = items.map(({ center }) => {
    const d = x === null ? range : Math.min(Math.abs(x - center), range);
    return 1 + ((max - 1) * (1 + Math.cos((Math.PI * d) / range))) / 2;
  });
  const extras = items.map((it, i) => (scales[i] - 1) * it.width);
  const total = extras.reduce((a, b) => a + b, 0);
  let before = 0;
  return {
    grow: total / 2,
    items: extras.map((extra, i) => {
      const shift = before + extra / 2 - total / 2;
      before += extra;
      return { scale: scales[i], shift };
    }),
  };
}
