"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useRecruiter } from "./mode";

export default function Effects() {
  const path = usePathname();
  const compact = useRecruiter();
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (compact) return;
    let dead = false, cleanup = () => { };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const run = async () => {
      cleanup();
      if (reduced.matches || dead) return;
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]);
      if (dead || reduced.matches) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const splits: ReturnType<typeof SplitText.create>[] = [];
      const ctx = gsap.context(() => {
        const top = document.querySelector(".hero");
        if (top) {
          if (!window.scrollY && !location.hash && performance.now() < 2200) {
            const names = gsap.utils.toArray<HTMLElement>(".name");
            names.forEach((el, i) => {
              const split = SplitText.create(el, { type: "chars", aria: "none" });
              splits.push(split);
              gsap.from(split.chars, {
                yPercent: 105, stagger: .032, duration: .62, delay: i * .09, ease: "power3.out",
                onComplete: () => split.revert()
              });
            });
          }
          gsap.to(".hero-text", { yPercent: -9, ease: "none", scrollTrigger: { trigger: top, start: "top top", end: "bottom top", scrub: true } });
          gsap.to(".gridmarks", { yPercent: 12, ease: "none", scrollTrigger: { trigger: top, start: "top top", end: "bottom top", scrub: true } });
          gsap.from(".track", { clipPath: "inset(0 0 15% 0)", scrollTrigger: { trigger: ".track", start: "top 96%", end: "top 58%", scrub: true } });
        }
        const nodes = gsap.utils.toArray<HTMLElement>(".reveal, .story h3");
        nodes.forEach(el => {
          gsap.from(el, { y: 18, duration: .5, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 96%", once: true } });
        });
        if (document.querySelector(".diagram")) {
          gsap.from(".diagram i", { scaleX: 0, transformOrigin: "left", stagger: .12, scrollTrigger: { trigger: ".diagram", start: "top 88%", end: "bottom 55%", scrub: true } });
        }
        gsap.from("footer h2", { xPercent: -3, scrollTrigger: { trigger: "footer", start: "top bottom", end: "top 18%", scrub: true } });
      });
      cleanup = () => { ctx.revert(); splits.forEach(s => s.revert()) };
    };
    const init = () => void run().catch(() => cleanup());
    init(); reduced.addEventListener("change", init);
    return () => { dead = true; reduced.removeEventListener("change", init); cleanup() };
  }, [compact, path]);
  useEffect(() => {
    const el = label.current;
    if (!el || compact) return;
    const fine = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const hide = () => { el.hidden = true };
    const move = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) return hide();
      const target = e.target.closest<HTMLElement>("[data-cursor],a[href^='https']");
      if (!target || target.closest("dialog")) return hide();
      el.textContent = target.dataset.cursor || "External link";
      el.hidden = false;
      el.style.transform = "translate3d(" + Math.min(e.clientX + 16, innerWidth - el.offsetWidth - 6) + "px," + Math.min(e.clientY + 16, innerHeight - 38) + "px,0)";
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", hide);
    document.addEventListener("pointerleave", hide);
    return () => { hide(); window.removeEventListener("pointermove", move); window.removeEventListener("scroll", hide); document.removeEventListener("pointerleave", hide) };
  }, [compact, path]);
  return <span className="cursor mono" hidden aria-hidden="true" ref={label} />;
}
