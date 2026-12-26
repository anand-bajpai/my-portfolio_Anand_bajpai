"use client";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, Rotate3D } from "lucide-react";
import { aiTools, createLabels, originY, spinRate, tech, type Route } from "@/scene/labels";
import { useRecruiter } from "@/hooks/mode";

const Scene = dynamic(() => import("./HeroScene"), { ssr: false });
class Boundary extends Component<{ children: ReactNode; failed: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.failed() }
  render() { return this.state.failed ? null : this.props.children }
}
export default function Sculpture({ poster }: { poster: Route }) {
  const still = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLSpanElement>(null);
  const labels = useRef<ReturnType<typeof createLabels> | null>(null);
  const elapsed = useRef(0);
  const route = useRef(poster);
  const [motion, setMotion] = useState(false);
  const area = useRef<HTMLElement>(null);
  const recruiter = useRecruiter();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [turn, setTurn] = useState(0);
  const running = motion && visible && !paused && !recruiter;
  const advance = useCallback((dt: number, path: Route) => {
    elapsed.current += Math.min(dt, .08);
    route.current = path;
    labels.current?.paint(path, elapsed.current);
    return elapsed.current;
  }, []);
  useEffect(() => {
    const host = overlay.current;
    if (!host || recruiter) return;
    const layer = createLabels(host);
    labels.current = layer;
    const resize = new ResizeObserver(() => {
      layer.measure();
      layer.paint(route.current, elapsed.current);
    });
    resize.observe(host);
    return () => { resize.disconnect(); labels.current = null };
  }, [recruiter]);
  // Share one clock between the poster and WebGL. Only one drives the
  // labels at a time, so switching renderers never restarts their journey.
  useEffect(() => {
    const img = still.current;
    if (!img || recruiter || ready) return;
    function render(dt: number) {
      const t = advance(dt, poster);
      if (img) img.style.transform = 'rotate(' + (-t * spinRate) + 'rad)';
    }
    render(0);
    if (!running) return;
    let frame = 0, last = performance.now();
    const draw = (now: number) => {
      if (now - last >= 30) { render((now - last) / 1000); last = now }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [running, ready, recruiter, poster, advance]);
  const reveal = useCallback(() => setReady(true), []);
  const fail = useCallback(() => { setEnabled(false); setReady(false) }, []);
  useEffect(() => {
    if (recruiter) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    let cancelled = false;
    const check = () => {
      const allowMotion = !reduce.matches && !device.connection?.saveData;
      setMotion(allowMotion);
      if (!allowMotion || (device.deviceMemory ?? 8) < 4 || navigator.hardwareConcurrency < 4) { fail(); return }
      try {
        const test = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
        if (!test) { fail(); return }
        test.getExtension("WEBGL_lose_context")?.loseContext();
        if (!cancelled) setEnabled(true);
      } catch { fail() }
    };
    const timer = setTimeout(check, 160);
    reduce.addEventListener("change", check);
    let inView = true;
    const update = () => setVisible(inView && !document.hidden && !document.querySelector("dialog[open]"));
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() });
    if (area.current) observer.observe(area.current);
    const dialogs = new MutationObserver(update);
    document.querySelectorAll("dialog").forEach(el => dialogs.observe(el, { attributes: true, attributeFilter: ["open"] }));
    document.addEventListener("visibilitychange", update);
    return () => { cancelled = true; fail(); clearTimeout(timer); reduce.removeEventListener("change", check); observer.disconnect(); dialogs.disconnect(); document.removeEventListener("visibilitychange", update) };
  }, [recruiter, fail]);
  const start = useRef<number | null>(null);
  return <figure className="sculpture" ref={area} aria-label="Data flow sculpture">
    <div className="gridmarks" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="knot" data-ready={ready && !recruiter} data-cursor={ready && !paused ? "Drag" : undefined}
      onPointerDown={e => { if (ready && !paused && e.pointerType === "mouse") { e.currentTarget.setPointerCapture(e.pointerId); start.current = e.clientX } }}
      onPointerMove={e => { if (start.current !== null) { const dx = e.clientX - start.current; setTurn(t => t + dx * .01); start.current = e.clientX } }}
      onLostPointerCapture={() => { start.current = null }}>
      <img ref={still} style={{ transformOrigin: "50% " + originY * 100 + "%" }} className="still" alt="Three channels of a continuous metal cable carrying orange signals" src="/signal.webp" width="1152" height="1152" fetchPriority="high" draggable={false} />
      {enabled && !recruiter && <Boundary failed={fail}><Scene running={running} advance={advance} ready={reveal} lost={fail} turn={turn} /></Boundary>}
      <span ref={overlay} className="tech-trace" aria-hidden="true">
        {tech.map(name => <span className="tech-marker" key={name} data-ai={aiTools.has(name) || undefined}>{name}</span>)}
      </span>
    </div>
    <figcaption className="mono">
      <span><b>Fig. 01</b> / Signal loop</span>
      {motion && <div className="tools">
        {ready && <button aria-label="Rotate sculpture" title="Rotate sculpture" onClick={() => { setPaused(false); setTurn(t => t + Math.PI / 2) }}><Rotate3D size={17} /></button>}
        <button aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(p => !p)}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
      </div>}
    </figcaption>
  </figure>
}
