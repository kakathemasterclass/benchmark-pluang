/** Smooth SVG path that never overshoots its points: the "monotone" curve recharts draws. */
export function monotonePath(points: [number, number][]) {
  const slopes = points.slice(1).map(([x, y], index) => (y - points[index][1]) / (x - points[index][0]));
  const inner = slopes.slice(1).map((slope, index) => {
    const before = slopes[index];
    const left = points[index + 1][0] - points[index][0];
    const right = points[index + 2][0] - points[index + 1][0];
    const mean = (before * right + slope * left) / (left + right);
    return (Math.sign(before) + Math.sign(slope)) * Math.min(Math.abs(before), Math.abs(slope), Math.abs(mean) / 2) || 0;
  });
  const last = slopes.length - 1;
  const tangents = [(3 * slopes[0] - inner[0]) / 2, ...inner, (3 * slopes[last] - inner[last - 1]) / 2];
  return points.slice(1).reduce((path, [x, y], index) => {
    const [px, py] = points[index];
    const third = (x - px) / 3;
    return `${path}C${px + third},${py + third * tangents[index]},${x - third},${y - third * tangents[index + 1]},${x},${y}`;
  }, `M${points[0].join()}`);
}
