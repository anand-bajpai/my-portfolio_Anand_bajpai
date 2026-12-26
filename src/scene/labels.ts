export type Route = [number, number, number][];
export const tech = [
  "Node.js", "ChatGPT", "React", "HTML", "TypeScript", "FastAPI", "Gemini",
  "CSS", "Next.js", "Python", "MongoDB", "JavaScript", "Claude"
];
export const aiTools = new Set(["ChatGPT", "Claude", "Gemini"]);
export const spinRate = .085;
export const lap = 36;
export const phaseOffset = .017;
export const viewWidth = 7.65;
export const lift = .24;
export const originY = .5 - lift / viewWidth;

// Keep type upright while its orange anchor follows the moving cable.
export function createLabels(container: HTMLElement) {
  const items = Array.from(container.children, child => {
    const el = child as HTMLElement;
    // Returning from recruiter mode can reuse markers from a previous frame.
    return { el, x: 0, y: 0, width: 0, alpha: Number(el.style.opacity) || 0 };
  });
  let size = 0, halfWindow = 0;
  function measure() {
    size = container.offsetWidth;
    // Show more of each bend on wider screens. Every name passes each
    // bend once per lap, in sync with the matching light in the shader.
    halfWindow = Math.min(.105, Math.max(.067, size / 6000));
    for (const item of items) item.width = item.el.offsetWidth;
  }
  function paint(path: Route, t: number) {
    if (!size) return;
    const c = Math.cos(t * spinRate), s = Math.sin(t * spinRate);
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const progress = (i / items.length + phaseOffset + t / lap) % 1;
      const position = progress * path.length;
      const index = Math.floor(position), f = position - index;
      const a = path[index], b = path[(index + 1) % path.length];
      const x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      const inset = item.width / 2 + 3;
      item.x = Math.min(size - inset, Math.max(inset, (x * c + y * s + .5) * size));
      item.y = Math.min(size - 16, Math.max(16, (y * c - x * s + originY) * size));
      const fromBend = Math.abs(((progress + 1 - .025) * 3) % 1 - .5) / 3;
      const reveal = Math.min(1, Math.max(0, (halfWindow - fromBend) / .014));
      let alpha = reveal * (a[2] + (b[2] - a[2]) * f);
      if (!alpha) {
        if (item.alpha) item.el.style.opacity = "0";
        item.alpha = 0;
        continue;
      }
      // At small sizes a bend can put two labels side by side. Fade the
      // second before their edges meet, keeping the copper strand readable.
      for (let j = 0; j < i; j++) {
        const other = items[j];
        if (!other.alpha) continue;
        const dx = Math.abs(item.x - other.x) - (item.width + other.width) / 2;
        const dy = Math.abs(item.y - other.y) - 27;
        const gap = Math.max(dx, dy);
        if (gap < 12) alpha *= 1 - other.alpha * (1 - Math.max(0, gap / 12));
      }
      item.alpha = alpha;
      item.el.style.transform = `translate3d(${item.x.toFixed(2)}px,${item.y.toFixed(2)}px,0) translate(-50%, -50%)`;
      item.el.style.opacity = alpha.toFixed(2);
    }
  }
  return { measure, paint };
}
